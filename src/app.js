const express = require("express");

const { connectDb } = require("./config/database");
const app = express();
const User = require("./models/user");

app.use(express.json());

// app.use((req, res) => {
//   res.send("Hello from res server", res);
// });
// app.use("/test", (req, res) => {
//   res.send("Hello from res server", res);
// });

app.post("/signup", async (req, res, next) => {
  // const userObj = {
  //   firstName: "Kamlesh",
  //   lastName: "Jaiswal",
  //   age: 28,
  //   gender: "Male",
  //   emailId: "kamlesh@gmail.com",
  //   password: "Abcd1234",
  // };
  // creating a new instance of a user model
  const user = new User(req.body);

  try {
    await user.save();
    res.send("user added successfully!");
  } catch (err) {
    res.status(400).send("having error while signup", err?.message);
  }
});

app.get("/user", async (req, res) => {
  try {
    const user = await User.find({ emailId: req.body.emailId });
    if (user?.length === 0) {
      res.status(404).send("data not found");
    } else {
      res.send(user);
    }
  } catch (err) {
    res.status(400).send("error finding id", err.message);
  }
});

app.get("/feed", async (req, res) => {
  try {
    const user = await User.find({});
    if (user.length === 0) {
      res.status(404).send("data not there");
    } else {
      res.send(user);
    }
  } catch (err) {
    res.status(500).send("error while finding data", err.message);
  }
});

app.delete("/user", async (req, res) => {
  const uesrId = req.body.uesrId;
  try {
    // const user = await User.findByIdAndDelete({_id: userId})
    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      res.status(404).send("user not found");
    } else {
      res.send("user deleted successfully");
    }
  } catch (err) {
    res.status(500).send("error while deletion");
  }
});

app.patch("/user/:userId", async (req, res) => {
  // const uesrId = req.body.uesrId;
  const uesrId = req.params?.uesrId;
  const data = req.body;

  try {
  const allowedUpdate = [
    "age",
    "gender",
    "skills",
    "about",
    "photoUrl",
  ];

  const isUpdateAllowed = Object.keys(data)?.every((k) => allowedUpdate.includes(k));

  if (!isUpdateAllowed){
   throw new Error('update not allowed')
  }


    // const user = await User.findByIdAndDelete({_id: userId})
    if (!user) {
      // const user = await User.findByIdAndUpdate({ _id: userId }, data);
      const user = await User.findByIdAndUpdate({ _id: userId }, data, {
        returnDocument: "before",
        runValidators: true,
      });
      res.status(404).send("user not found");
    } else {
      res.send("user updated successfully");
    }
  } catch (err) {
    res.status(500).send("error while deletion");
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
