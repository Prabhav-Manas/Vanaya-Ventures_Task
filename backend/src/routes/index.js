const express = require("express");

const router = express.Router();

const authRoutes = require("./auth.routes");
const formRoutes = require("./form.routes");

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API is running successfully."
    });
});

router.use("/auth", authRoutes);

router.use("/forms", formRoutes);

module.exports = router;