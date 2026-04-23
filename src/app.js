const express = require("express");

const { connectDb } = require("./config/database");
const app = express();
const User = require("./models/user");

// app.use((req, res) => {
//   res.send("Hello from res server", res);
// });
// app.use("/test", (req, res) => {
//   res.send("Hello from res server", res);
// });

app.post("/signup", async (req, res, next) => {
  const userObj = {
    firstName: "Kamlesh",
    lastName: "Jaiswal",
    age: 28,
    gender: "Male",
    emailId: "kamlesh@gmail.com",
    password: "Abcd1234",
  };
  // creating a new instance of a user model
  const user = new User(userObj);

  try {
    await user.save();
    res.send("user added successfully!");
  } catch (err) {
    res.status(400).send("having error while signup", err?.message);
  }
});

connectDb()
  .then(() => {
    console.log("database connected");

    app.listen(3000, () => console.log("server is running on 3000 port"));
  })
  .catch((err) => {
    console.error(err);
  });

// mongodb+srv://rudhir97_db_user:FOfd5bCH2iXlefa8@devtinder.yzohmp3.mongodb.net/
// mongodb+srv://rudhir97_db_user:FOfd5bCH2iXlefa8@devtinder.yzohmp3.mongodb.net/
