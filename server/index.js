const express = require("express");
const config = require("config");
const mongoose = require("mongoose");
const path = require("path");

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json({ extended: true }));

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/user", require("./routes/user.routes"));

app.use(express.static(path.join(__dirname, "../client/build")));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
});

const start = async () => {
  try {
    // Підключення до БД MongoDB
    await mongoose.connect(config.get("mongoUri"), {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    app.listen(PORT, () =>
      console.log(`App has been running on port ${PORT}...`)
    );
  } catch (error) {
    console.error(`Server Error`, error.message);
    process.exit(1);
  }
};

start();

// const testArr1 = [0, 20, 12, 3, 0, 5, 0];

// const newArr = Array.from({ length: 40 }, () => Math.floor(Math.random() * 40));
// console.log(newArr, "newArr before");
// let indexOfFirstZeroElement = 0;
// const testArr = testArr1.map((item, index) => {
//   if (item === 0 && index === 0)
//   if (item === 0) {
//     item = 100;
//     indexOfFirstZeroElement = index;
//   } else if (item === 0 && indexOfFirstZeroElement !== index) {
//     item = 1;
//   }
//   return item;
// });
// console.log(testArr);
