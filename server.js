const express = require("express");
const cors = require("cors");
const { RtcTokenBuilder, RtcRole } = require("agora-access-token");

const app = express();
app.use(cors());

const APP_ID = "476059b79ae04521b42f9e3957cee6f8";
const APP_CERTIFICATE = "506bd540597e4e61b3580355dc59b153";

app.get("/", (req, res) => {
    res.send("Token server is running");
});

app.get("/token", (req, res) => {
    const channelName = req.query.channel;
    let uid = req.query.uid;

    if (!channelName) {
        return res.status(400).json({ error: "Channel is required" });
    }

    uid = uid ? parseInt(uid) : 0;

    const role = RtcRole.PUBLISHER;
    const expirationTimeInSeconds = 3600;

    const currentTimestamp = Math.floor(Date.now() / 1000);
    const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;

    const token = RtcTokenBuilder.buildTokenWithUid(
        APP_ID,
        APP_CERTIFICATE,
        channelName,
        uid,
        role,
        privilegeExpiredTs
    );

    res.json({ token });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
