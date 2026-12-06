const usersModel = require("../model/user");
const banUserModel = require("../model/ban-user");
const validator = require("../validator/userValidation");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.signUp = async (req, res) => {
  const { firstname, lastname, username, email, phone, password } = req.body;

  const isValid = validator(req.body);

  if (isValid !== true) {
    return res.send(isValid);
  }

  const isUserExists = await usersModel.findOne({
    $or: [{ username: username }, { phone: phone }, { email: email }],
  });

  if (isUserExists) {
    return res.json({ message: "user already exists" });
  }

  const isUserBanned = await banUserModel.findOne({
    $or: [{ phone }, { email }, { username }],
  });

  if (isUserBanned) {
    return res.status(422).json({ message: "user have been banned" });
  }

  const hashedPass = await bcrypt.hash(password, 5);
  const user = await usersModel.create({
    firstname,
    lastname,
    username,
    email,
    phone,
    password: hashedPass,
  });

  const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRED);
  res.json({ token: token });

  res.end();
};
