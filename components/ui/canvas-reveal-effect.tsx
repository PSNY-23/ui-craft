'use client';
import { cn } from '@/lib/utils';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';

export const CanvasRevealEffect = ({
  animationSpeed = 0.4,
  opacities = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1],
  colors = [[0, 255, 255]],
  containerClassName,
  dotSize,
  showGradient = true,
}: {
  animationSpeed?: number;
  opacities?: number[];
  colors?: number[][];
  containerClassName?: string;
  dotSize?: number;
  showGradient?: boolean;
}) => {
  return (
    <div className={cn('h-full relative bg-white w-full', containerClassName)}>
      <div className="h-full w-full">
        <DotMatrix
          colors={colors}
          dotSize={dotSize ?? 3}
          opacities={opacities}
          shader={`
            float animation_speed_factor = ${animationSpeed.toFixed(1)};
            float intro_offset = distance(u_resolution / 2.0 / u_total_size, st2) * 0.01 + (random(st2) * 0.15);
            opacity *= step(intro_offset, u_time * animation_speed_factor);
            opacity *= clamp((1.0 - step(intro_offset + 0.1, u_time * animation_speed_factor)) * 1.25, 1.0, 1.25);
          `}
          center={['x', 'y']}
        />
      </div>
      {showGradient && <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-[84%]" />}
    </div>
  );
};

interface DotMatrixProps {
  colors?: number[][];
  opacities?: number[];
  totalSize?: number;
  dotSize?: number;
  shader?: string;
  center?: ('x' | 'y')[];
}

const DotMatrix: React.FC<DotMatrixProps> = ({
  colors = [[0, 0, 0]],
  opacities = [0.04, 0.04, 0.04, 0.04, 0.04, 0.08, 0.08, 0.08, 0.08, 0.14],
  totalSize = 4,
  dotSize = 2,
  shader = '',
}) => {
  const uniforms = useMemo(() => {
    let colorsArray: number[][] = Array(6).fill(colors[0]);
    if (colors.length === 2) {
      colorsArray = [colors[0], colors[0], colors[0], colors[1], colors[1], colors[1]];
    } else if (colors.length === 3) {
      colorsArray = [colors[0], colors[0], colors[1], colors[1], colors[2], colors[2]];
    }

    return {
      u_colors: {
        value: colorsArray.map(color => [color[0] / 255, color[1] / 255, color[2] / 255]),
        type: 'uniform3fv' as const,
      },
      u_opacities: {
        value: opacities,
        type: 'uniform1fv' as const,
      },
      u_total_size: {
        value: totalSize,
        type: 'uniform1f' as const,
      },
      u_dot_size: {
        value: dotSize,
        type: 'uniform1f' as const,
      },
    };
  }, [colors, opacities, totalSize, dotSize]);

  return <Shader source={shader} uniforms={uniforms} maxFps={60} />;
};

type UniformValue = number | number[] | number[][];
type Uniforms = Record<
  string,
  {
    value: UniformValue;
    type?: 'uniform1f' | 'uniform1fv' | 'uniform2f' | 'uniform3f' | 'uniform3fv';
  }
>;

interface ShaderMaterialProps {
  source: string;
  uniforms: Uniforms;
  maxFps?: number;
}

const ShaderMaterial: React.FC<ShaderMaterialProps> = ({ source, uniforms, maxFps = 60 }) => {
  const { size } = useThree();
  const ref = useRef<THREE.Mesh>(null);
  const lastFrameTime = useRef(0);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const elapsed = clock.getElapsedTime();
    if (elapsed - lastFrameTime.current < 1 / maxFps) return;
    lastFrameTime.current = elapsed;

    const material = ref.current.material as THREE.ShaderMaterial;
    if (material.uniforms.u_time) material.uniforms.u_time.value = elapsed;
  });

  const material = useMemo(() => {
    const preparedUniforms: Record<string, THREE.IUniform> = {};

    for (const name in uniforms) {
      const u = uniforms[name];
      switch (u.type) {
        case 'uniform1f':
          preparedUniforms[name] = { value: u.value as number };
          break;
        case 'uniform1fv':
          preparedUniforms[name] = { value: u.value as number[] };
          break;
        case 'uniform3f':
          preparedUniforms[name] = { value: new THREE.Vector3().fromArray(u.value as number[]) };
          break;
        case 'uniform3fv':
          preparedUniforms[name] = {
            value: (u.value as number[][]).map(arr => new THREE.Vector3().fromArray(arr)),
          };
          break;
        case 'uniform2f':
          preparedUniforms[name] = { value: new THREE.Vector2().fromArray(u.value as number[]) };
          break;
        default:
          preparedUniforms[name] = { value: u.value as number | number[] | number[][] };
          break;
      }
    }

    preparedUniforms.u_time = { value: 0 };
    preparedUniforms.u_resolution = { value: new THREE.Vector2(size.width * 2, size.height * 2) };

    return new THREE.ShaderMaterial({
      vertexShader: `
        precision mediump float;
        in vec3 position;
        uniform vec2 u_resolution;
        out vec2 fragCoord;
        void main() {
          gl_Position = vec4(position.xy, 0.0, 1.0);
          fragCoord = (position.xy + vec2(1.0)) * 0.5 * u_resolution;
          fragCoord.y = u_resolution.y - fragCoord.y;
        }
      `,
      fragmentShader: source,
      uniforms: preparedUniforms,
      glslVersion: THREE.GLSL3,
      blending: THREE.CustomBlending,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneFactor,
    });
  }, [source, uniforms, size.width, size.height]);

  return (
    <mesh ref={ref}>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
};

interface ShaderProps {
  source: string;
  uniforms: Uniforms;
  maxFps?: number;
}

const Shader: React.FC<ShaderProps> = ({ source, uniforms, maxFps = 60 }) => {
  return (
    <Canvas className="absolute inset-0 h-full w-full">
      <ShaderMaterial source={source} uniforms={uniforms} maxFps={maxFps} />
    </Canvas>
  );
};
