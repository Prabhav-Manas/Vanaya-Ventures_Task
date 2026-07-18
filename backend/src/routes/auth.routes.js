const express = require("express");

const router = express.Router();

const {signUp, signIn} = require("../controllers/auth.controller");

const {signUpValidation, signInValidation} = require("../validations/auth.validation");

const validate = require("../middleware/validate.middleware");

router.post("/signup", signUpValidation, validate, signUp);

router.post("/signin", signInValidation, validate, signIn);

module.exports = router;