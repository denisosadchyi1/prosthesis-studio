const { Router } = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("config");
const { check, validationResult } = require("express-validator");
const User = require("../models/User");
const router = Router();

// реєстрація користувача в систему, збережння даних в БД

router.post(
  "/register",
  [
    check("email", "Invalid email").isEmail(),
    check("password", "The minimum length of password is 6 symbols").isLength({
      min: 6,
    }),
    check(
      "firstName",
      "The minimum length of first name is 1 symbols"
    ).isLength({
      min: 1,
    }),
    check("lastName", "The minimum length of last name is 1 symbols").isLength({
      min: 1,
    }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);

      !errors.isEmpty() &&
        res.status(400).json({
          errors: errors.array(),
          message: "Incorrect data while registration",
        });

      const { email, password, firstName, lastName } = req.body;

      const potentialUser = await User.findOne({ email });

      potentialUser &&
        res.status(400).json({ message: "User with this email exist now" });

      const hashedPassword = await bcrypt.hash(password, 12);
      const user = new User({
        email,
        password: hashedPassword,
        firstName,
        lastName,
      });

      await user.save();

      if (!user) {
        return res.status(400).json({ message: "User not found" });
      }

      const token = jwt.sign({ userId: user.id }, config.get("jwtSecret"), {
        expiresIn: "1h",
      });

      res
        .status(201)
        .json({ message: "User has been created ;)", token, userId: user.id });
    } catch (error) {
      res.status(500).json({ message: "Something go wrong, try again" });
    }
  }
);

// Авторізація користувача в систему

router.post(
  "/login",
  [
    check("email", "Enter correct email").normalizeEmail().isEmail(),
    check("password", "Enter correct password").exists(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        res.status(400).json({
          errors: errors.array(),
          message: "Incorrect data while login",
        });
      }

      const { email, password } = req.body;

      const user = await User.findOne({ email });

      if (!user) {
        return res.status(400).json({ message: "User not found" });
      }

      const isMath = await bcrypt.compare(password, user.password);

      if (!isMath) {
        return res.status(400).json({ message: "Enter correct password" });
      }

      const token = jwt.sign({ userId: user.id }, config.get("jwtSecret"), {
        expiresIn: "1h",
      });

      res.json({ token, userId: user.id });
    } catch (error) {
      console.log(error, "ERROR");
      res.status(500).json({ message: "Something go wrong, try again" });
    }
  }
);

module.exports = router;
