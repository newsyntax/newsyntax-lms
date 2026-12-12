const mongoose = require("mongoose");
const banUserModel = require("../model/ban-user");
const usersModel = require("../model/user");
const isValidID = require("../utils/isValidID");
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
  isValidID(id);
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
  }
};

exports.updateUserByAdmin = async (req, res) => {};

exports.updateUser = async (req, res) => {};
exports.createUserByAdmin = async (req, res) => {};
exports.upgradeToAdmin = async (req, res) => {};
