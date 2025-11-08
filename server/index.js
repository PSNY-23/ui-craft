const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");

const app = express();
const PORT = 3001;

const BASE_URL =
  "https://epds.bihar.gov.in/RCList_Village_Wise.aspx?Village_Code_PMO=1022101299237062&&Village_Name_PMO=Boria&&Panchayat_Code_PMO=002540&&Panchayat_Name_PMO=BORIYA%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20&&District_Code_PMO=221&&District_Name_PMO=Samastipur&&Tahsil_Code_PMO=01299&&Tahsil_Name_PMO=Bibhutpur";

const parseData = (html) => {
  const $ = cheerio.load(html);
  const rows = [];
  $("#gridmain tr").each((i, el) => {
    const cells = $(el).find("td");
    if (cells.length === 7) {
      rows.push({
        sno: $(cells[0]).text().trim(),
        rc: $(cells[1]).text().trim(),
        type: $(cells[2]).text().trim(),
        name: $(cells[3]).text().trim(),
        father: $(cells[4]).text().trim(),
        members: $(cells[5]).text().trim(),
        dealer: $(cells[6]).text().trim(),
      });
    }
  });
  return rows;
};

const extractState = (html) => {
  const $ = cheerio.load(html);
  return {
    __VIEWSTATE: $("#__VIEWSTATE").val(),
    __EVENTVALIDATION: $("#__EVENTVALIDATION").val(),
    html,
  };
};

app.get("/api/ration-data", async (req, res) => {
  try {
    let allData = [];

    // Start from page 1
    const firstRes = await axios.get(BASE_URL);
    let state = extractState(firstRes.data);
    allData.push(...parseData(state.html));

    const totalPages = 29; // adjust later by parsing page links if needed

    // Page 2 to total
    for (let i = 2; i <= totalPages; i++) {
      console.log("Fetching page", i);
      const formData = new URLSearchParams({
        __EVENTTARGET: "gridmain",
        __EVENTARGUMENT: `Page$${i}`,
        __VIEWSTATE: state.__VIEWSTATE,
        __EVENTVALIDATION: state.__EVENTVALIDATION,
        __VIEWSTATEGENERATOR: "6153E786", // can stay static
      });

      const resPost = await axios.post(BASE_URL, formData.toString(), {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      state = extractState(resPost.data);
      allData.push(...parseData(state.html));
    }

    res.json(allData);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Failed to fetch ration data." });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
