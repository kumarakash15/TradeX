
const express = require("express");
const bcrypt = require("bcryptjs");
const passport = require("passport");

const { UserModel } = require("../model/UserModel");

const router = express.Router();

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    if (!name || !email || !mobile || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedMobile = String(mobile).trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Enter a valid email address",
      });
    }

    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      return res.status(400).json({
        message: "Enter a valid Indian mobile number",
      });
    }

    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters",
      });
    }

    const existingUser = await UserModel.findOne({
      $or: [
        { email: normalizedEmail },
        { mobile: normalizedMobile },
      ],
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email or mobile already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = new UserModel({
      name: name.trim(),
      email: normalizedEmail,
      mobile: normalizedMobile,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      message: "Account created successfully",
    });
  } catch (error) {
    console.error("Signup error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email or mobile already exists",
      });
    }

    return res.status(500).json({
      message: "Unable to create account",
    });
  }
});

// LOGIN
router.post("/login", (req, res, next) => {
  passport.authenticate("local", (error, user, info) => {
    if (error) {
      console.error("Passport login error:", error);
      return next(error);
    }

    if (!user) {
      return res.status(401).json({
        message: info?.message || "Invalid email or password",
      });
    }

    req.logIn(user, (loginError) => {
      if (loginError) {
        console.error("Session login error:", loginError);
        return next(loginError);
      }

      req.session.save((sessionError) => {
        if (sessionError) {
          console.error("Session save error:", sessionError);
          return next(sessionError);
        }

        return res.status(200).json({
          message: "Login successful",
          user: {
            name: user.name,
            email: user.email,
          },
        });
      });
    });
  })(req, res, next);
});

// CHECK LOGIN
router.get("/me", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({
      authenticated: false,
      message: "Please login first",
    });
  }

  return res.status(200).json({
    authenticated: true,
    user: {
      name: req.user.name,
      email: req.user.email,
    },
  });
});

// LOGOUT

// LOGOUT
router.post("/logout", (req, res, next) => {
  req.logout((error) => {
    if (error) {
      return next(error);
    }
    req.session.destroy((sessionError) => {
      if (sessionError) {
        return next(sessionError);
      }
      const isProduction = process.env.NODE_ENV === "production";
      res.clearCookie("tradeX.sid", {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
      });
      return res.status(200).json({
        message: "Logout successful",
      });
    });
  });
});

module.exports = router;