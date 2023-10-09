const { Router } = require("express");
const auth = require("../middleware/auth.middleware");
const bcrypt = require("bcryptjs");
const { check, validationResult } = require("express-validator");
const User = require("../models/User");
const router = Router();

router.get("/:id", auth, async (req, res) => {
  try {
    bcrypt.compare(User, User.findById(req.params.id).password, )
    const data = await User.findById(req.params.id);
    console.log(data, "data");
    res.json(data);
  } catch (error) {
    console.log(error, "error");
    res.status(500).json({ message: "Something go wrong, try again" });
  }
});

router.put(
  "/:id",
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
          message: "Incorrect data while update user",
        });

      const { email, password, firstName, lastName } = req.body;

      // const potentialUser = await User.findOne({ email });

      // potentialUser &&
      //   res.status(400).json({ message: "User with this email exist now" });

      const hashedPassword = await bcrypt.hash(password, 12);
      // const user = new User({ email, password: hashedPassword, firstName, lastName });
      console.log(req.params.id, "Find user by id");
      const userData = {
        email,
        firstName,
        lastName,
      };
      await User.findByIdAndUpdate({ _id: req.params.id }, userData, {
        new: true,
      });
      // User.findByIdAndUpdate(req.params.id, {
      //   email,
      //   firstName,
      //   lastName,
      // });

      // if (!user) {
      //   return res.status(400).json({ message: "User not found" });
      // }

      // const token = jwt.sign({ userId: user.id }, config.get("jwtSecret"), {
      //   expiresIn: "1h",
      // });

      res.status(201).json({ message: "User has been update ;)" });
    } catch (error) {
      console.log(error, "error update user");
      res.status(500).json({ message: "Something go wrong, try again" });
    }
  }
);

module.exports = router;
