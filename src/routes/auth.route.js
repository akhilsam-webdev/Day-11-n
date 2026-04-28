const express = require("express");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const isUserEmailExists = await userModel.findOne({ email });
  if (isUserEmailExists) {
    return res.status(400).json({
      msg: "user email already exists",
    });
  }

  const user = await userModel.create({
    name,
    email,
    password,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("cookie", token);

  res.status(201).json({
    msg: "user created suff",
    user,
    token,
  });
});

module.exports = authRouter;
