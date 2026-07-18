const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {findUserByEmail, createUser} = require("../services/auth.service");

const env = require("../config/env");

// Sign up
const signUp = async (req, res) => {

    try {

        const {fullName, email, password} = req.body;

        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = await createUser({
            fullName,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            success: true,
            message: "Account created successfully.",
            user: {
                id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email
            }
        });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
};

// Sign in
const signIn = async (req, res) => {
    try {
        const {email, password} = req.body;

        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const isPasswordMatched = await bcrypt.compare(password, user.password);

        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const payload={
            id: user._id,
            email: user.email
        }

        const accessToken = jwt.sign(payload, env.JWT_SECRET,{expiresIn: "1d"});

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            accessToken,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });
    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
};

module.exports = {signUp, signIn};