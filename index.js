require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const axios = require("axios");

const app = express();
app.use(express.json());
app.use(helmet());

// rate limiting
const limiter = rateLimit({ windowMs: 60 * 1000, max: 5 });
app.use("/api/", limiter);

app.post("/api/order", async (req, res) => {
  const { name, uid, service, server, contact } = req.body;

  try {
    await axios.post(process.env.DISCORD_WEBHOOK_URL, {
      embeds: [
        {
          title: "📥 New Order",
          color: 0x5865f2,
          fields: [
            { name: "👤 Tên", value: name || "N/A", inline: true },
            { name: "🆔 UID", value: uid || "N/A", inline: true },
            { name: "💎 Gói", value: service || "N/A", inline: true },
            { name: "🌍 Server", value: server || "N/A", inline: true },
            { name: "📞 Liên hệ", value: contact || "N/A", inline: true },
          ],
          timestamp: new Date(),
        },
      ],
    });

    res.json({ success: true, message: "Đơn đã nhận và báo qua Discord ✅" });
  } catch (err) {
    console.error("Webhook error:", err.message);
    res.status(500).json({ success: false, error: "Gửi Discord thất bại" });
  }
});

app.listen(4000, () => console.log("Backend chạy cổng 4000"));
