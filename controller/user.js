const mongoose = require("mongoose");
const banUserModel = require("../model/ban-user");
const usersModel = require("../model/user");
const validator = require("../validator/userValidation");
const bcrypt = require("bcrypt");
exports.banUser = async (req, res) => {
  const { id } = req.params;
  const isValidID = mongoose.isValidObjectId(id);
  if (isValidID !== true) {
    return res.json({ message: "invalid id" });
  }

  const user = await usersModel.findOne({ _id: id });

  if (!user) {
    return res.json({ message: "no such user" });
  }

  const isUserBannedBefore = await banUserModel.findOne({
    $or: [
      { username: user.username },
      { phone: user.phone },
      { email: user.email },
    ],
  });

  if (isUserBannedBefore) {
    return res.json({ message: "user banned before" });
  }

  try {
    await banUserModel.create({
      username: user.username,
      email: user.email,
      phone: user.phone,
    });
    res.json({ message: `${user.firstname} ${user.lastname} banned` });
  } catch (error) {
    res.status(500).json({ message: "user is not banned an error eccord" });
  }
};

exports.UnBanUser = async (req, res) => {
  const { id } = req.params;
  const isValidID = mongoose.isValidObjectId(id);
  if (isValidID !== true) {
    return res.json({ message: "invalid id" });
  }

  const bannedUser = await banUserModel.findOne({ _id: id });

  if (!bannedUser) {
    return res.status(404).json({ message: "user is not banned" });
  }
  const isUserExsits = await usersModel.findOne({
    $or: [
      { username: bannedUser.username },
      { phone: bannedUser.phone },
      { email: bannedUser.email },
    ],
  });

  if (!isUserExsits) {
    return res.status(402).json({ message: "no such user" });
  }

  try {
    await banUserModel.deleteOne({ _id: id });
    res.json({ message: "user unbanned successfully" });
  } catch (error) {
    res.status(500).json({ message: "user is not banned an error eccord" });
  }
};

exports.getAllUsers = async (req, res) => {
  const users = await usersModel.find({}).select("-password");
  res.json(users);
};

exports.getAllBannedUsers = async (req, res) => {
  try {
    const bannedUsers = await banUserModel.find({});
    res.json(bannedUsers);
  } catch (error) {
    res.json(error);
  }
};

exports.removeUserByAdmin = async (req, res) => {
  const { id } = req.params;
  const isValidID = mongoose.isValidObjectId(id);
  if (isValidID !== true) {
    return res.json({ message: "invalid id" });
  }

  if (isValidID) {
    try {
      const user = await usersModel.findOne({ _id: id });
      if (!user) {
        return res.json({ message: "no such user" });
      }
      const isUserBanned = await banUserModel.findOne({
        $or: [
          { username: user.username },
          { email: user.email },
          { phone: user.phone },
        ],
      });

      if (!isUserBanned) {
        return;
      }
      await banUserModel.deleteOne({ username: user.username });
      await usersModel.deleteOne({ _id: id });
      res.json({ message: "user deleted successsfully" });
    } catch (error) {
      return res.json(error);
    }
  } else {
    return res.json({ message: "invalid id" });
  }
};

exports.updateUserByAdmin = async (req, res) => {
  //id validation
  const { id } = req.params;
  const isValidID = mongoose.isValidObjectId(id);
  if (!isValidID) {
    return res.json({ message: "invalid id" });
  }

  try {
    const isUserExists = await usersModel.findOne({ _id: id });
    if (!isUserExists) {
      return res.json({ message: "no such user" });
    }

    const { firstname, lastname, username, phone, password, email, role } =
      req.body;
    const hashedPass = await bcrypt.hash(password, 5);
    await usersModel.updateOne(
      { _id: id },
      {
        firstname,
        lastname,
        username,
        phone,
        password: hashedPass,
        email,
        role,
      },
    );
    return res.json({ message: "user update successfully" });
  } catch (error) {
    return res.json(error);
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const isValidID = mongoose.isValidObjectId(id);
  if (!isValidID) {
    return res.json({ message: "invalid id" });
  }

  try {
    const isUserExists = await usersModel.findOne({ _id: id });
    if (!isUserExists) {
      return res.json({ message: "no such user" });
    }

    const { firstname, lastname, username, phone, password, email } = req.body;
    const hashedPass = await bcrypt.hash(password, 5);
    await usersModel.updateOne(
      { _id: id },
      { firstname, lastname, username, phone, password: hashedPass, email },
    );
    return res.json({ message: "user update successfully" });
  } catch (error) {
    return res.json(error);
  }
};
exports.createUserByAdmin = async (req, res) => {
  const { firstname, lastname, username, email, phone, password, role } =
    req.body;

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
  try {
    const user = await usersModel.create({
      firstname,
      lastname,
      username,
      email,
      phone,
      role,
      password: hashedPass,
    });
    return res.json({ message: `${user.firstname} create successfully` });
  } catch (error) {
    return res.json(error);
  }
};
exports.editUserRole = async (req, res) => {
  const { id } = req.params;
  const isValidID = mongoose.isValidObjectId(id);
  if (!isValidID) {
    return res.json({ message: "invalid id" });
  }

  try {
    const isUserExists = await usersModel.findOne({ _id: id });
    if (!isUserExists) {
      return res.json({ message: "no such user" });
    }

    const { role } = req.body;
    await usersModel.updateOne({ _id: id }, { role });
    return res.json({ message: `user role edit to ${role} successfully` });
  } catch (error) {
    return res.json(error);
  }
};
