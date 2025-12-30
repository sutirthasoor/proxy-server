const express = require("express");
const app = express();

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/proxy", async (req, res) => {
  try {
    const url = req.query.url;

    if (!url || !url.includes("estartup.epharmasoftware.com")) {
      return res.status(403).json({ error: "Unauthorized URL" });
    }

    const response = await fetch(url); // native fetch
    const text = await response.text();

    res.status(200).send(text);
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).json({ error: "Proxy failed" });
  }
});

app.listen(3000, () => {
  console.log("✅ Proxy running at http://localhost:3000");
});
