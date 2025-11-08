'use client';
import { XIcon } from 'lucide-react';
import { Shape } from './_components/shape';
import { FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaArrowRight, FaFacebook } from 'react-icons/fa6';
import { useState } from 'react';
import { zenDots} from "@/lib/fonts"
import { motion } from 'motion/react';


const Page = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <div className="relative min-h-screen bg-black text-white pt-4">
      {/* Navbar */}
      <nav className="w-full fixed top-0 left-0 z-50 bg-black/90 backdrop-blur-md border-b border-[#888888]/20">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
          <h1 className="text-2xl font-bold">DOPLER.</h1>
          {/* Desktop Links */}
          <motion.ul
            className="hidden md:flex gap-8 font-semibold text-white"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {['Home', 'About', 'Features', 'Contact'].map((link, i) => (
              <motion.li
                key={i}
                className="hover:text-white hover:px-1 hover:underline underline-offset-2 hover:scale-105 transition-all duration-200 text-white/70 cursor-pointer"
                variants={fadeUp}
              >
                {link}
              </motion.li>
            ))}
          </motion.ul>
          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <XIcon className="h-6 w-6 text-white" />
          </button>
        </div>
        {/* Mobile Menu */}
        {menuOpen && (
          <motion.ul
            className="md:hidden flex flex-col gap-4 px-4 pb-4 font-semibold text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.3 } }}
            exit={{ opacity: 0, y: -20 }}
          >
            {['Home', 'About', 'Features', 'Contact'].map((link, i) => (
              <li key={i} className="hover:text-blue-400 cursor-pointer">
                {link}
              </li>
            ))}
          </motion.ul>
        )}
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl flex flex-col px-4 mx-auto pt-20 md:pt-28">
        <motion.div
          className="mt-24 md:mt-24 text-center"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.3, // stagger text animations
              },
            },
          }}
        >
          {/* Line 1 */}
          <motion.h2
            className="text-6xl md:text-7xl lg:text-[160px] font-extrabold bg-gradient-to-r from-white to-black via-white bg-clip-text text-transparent"
            variants={{
              hidden: { opacity: 0, y: 50, scale: 0.95 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: 'easeOut' } },
            }}
          >
            Built for What
          </motion.h2>

          {/* Line 2 */}
          <motion.h2
            className="text-6xl md:text-7xl lg:text-8xl font-semibold bg-gradient-to-r from-white to-black via-white bg-clip-text text-transparent"
            variants={{
              hidden: { opacity: 0, y: 50, scale: 0.95 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: 'easeOut' } },
            }}
          >
            Comes Next.
          </motion.h2>

          {/* Subtext */}
          <motion.p
            className="text-base md:text-lg font-semibold mt-4 text-gray-400"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
            }}
          >
            Future ready look for teams moving at the speed of innovation
          </motion.p>

          {/* Button */}
          <motion.div
            className="mt-6 inline-block"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }}
          >
            <button className="px-6 py-3 bg-white/80 rounded-md text-black/80 text-xl">
              GET STARTED
            </button>
          </motion.div>
        </motion.div>
        <div className="relative flex items-center justify-center mb-48">
          <Shape />
          <div className="absolute inset-y-48 inset-x-12 bg-linear-to-b from-black to-transparent"></div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 bg-black/20 backdrop-blur-xl w-full h-[600px] border-3 border-[#888888]/15">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-rows-[1fr_3fr]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {/* Row 1 - Titles */}
            {[
              { icon: <FaYoutube className="h-6 w-6" />, title: 'YouTube' },
              { icon: <XIcon className="h-6 w-6" />, title: 'Twitter' },
              { icon: <FaInstagram className="h-6 w-6" />, title: 'Instagram' },
              { icon: <FaFacebook className="h-6 w-6" />, title: 'Facebook' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center justify-between border-[3px] border-[#888888]/15 border-t-0 border-r-0 p-4 font-semibold text-white"
                variants={fadeUp}
              >
                <span className="flex items-center justify-start gap-4  hover:px-2  border-gray-600/30 transition-all duration-200">
                  {item.icon} {item.title}
                </span>
                <FaArrowRight className="h-4 w-4 hover:rotate-180 transition-all duration-200" />
              </motion.div>
            ))}

            {/* Row 2 - Content */}
            {[
              { title: 'Product', items: ['Technology', 'Integration', 'Releases', 'Status'] },
              { title: 'Resources', items: ['Docs', 'API Reference', 'Tutorials', 'System guide'] },
              { title: 'Product', items: ['Team', 'Culture', 'Jobs', 'Press Kit'] },
              {
                title: 'Legal',
                items: ['Imprint', 'Data Policy', 'Cookie policy', 'Accessibility', 'Terms of use'],
              },
            ].map((block, i) => (
              <motion.div
                key={i}
                className="border-[3px] border-[#888888]/15 border-t-0 border-r-0 p-4 text-white/40 leading-relaxed"
                variants={fadeUp}
              >
                <h3
                  className={`${zenDots.className} text-lg mb-2 hover:text-white transition-colors duration-200`}
                >
                  {block.title}
                </h3>
                <ul>
                  {block.items.map((item, j) => (
                    <li
                      key={j}
                      className="hover:text-white transition-colors duration-200 blur-[0.5px]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* Footer Bottom */}
          <div className="mt-12 flex flex-col md:flex-row justify-between items-start gap-4">
            <motion.div
              className="w-full md:w-1/4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
            >
              <h2 className="text-4xl font-bold">DOPLER.</h2>
              <p className="text-white/40 mt-4">
                In the new era of technology we look a in the future with certainty and pride to for
                our company and business.
              </p>
            </motion.div>
            <motion.div
              className="w-full md:w-2/4 flex flex-col md:flex-row items-start md:justify-end gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } }}
            >
              <input
                type="text"
                placeholder="NAME@EMAIL.COM"
                className="px-4 max-w-[300px] py-2 border border-gray-600/30 bg-white outline-none text-black flex-1"
              />
              <button className="px-4 py-2 flex items-center justify-center border-gray-600/30 border bg-gray-600/30">
                SUBSCRIBE
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
