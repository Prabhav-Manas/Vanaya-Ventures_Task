const express = require("express");

const router = express.Router();

const {createFormConfig, fetchFormConfig, submitForm} = require("../controllers/form.controller");

const authMiddleware = require("../middleware/auth.middleware");

router.post("/config", authMiddleware, createFormConfig);

router.get("/config", authMiddleware, fetchFormConfig);

router.post("/submit", authMiddleware, submitForm);

module.exports = router;