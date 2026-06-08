const express = require("express");
const path = require("path");
const QRCode = require("qrcode");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/generate", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Please enter text or a link." });
    }

    if (text.length > 1000) {
      return res.status(400).json({ error: "Text is too long. Please keep it under 1000 characters." });
    }

    const qrCode = await QRCode.toDataURL(text.trim(), {
      width: 320,
      margin: 2,
      color: {
        dark: "#111827",
        light: "#ffffff"
      }
    });

    res.json({ qrCode });
  } catch (error) {
    res.status(500).json({ error: "Unable to generate QR code." });
  }
});

app.listen(PORT, () => {
  console.log(`QR Code Generator running at http://localhost:${PORT}`);
});