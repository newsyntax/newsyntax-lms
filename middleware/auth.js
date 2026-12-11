const jwt = require("jsonwebtoken");
const usersModel = require("../model/user");
module.exports = async (req, res, next) => {
  const authHeader = req.header("Authorization")?.split(" ");
  if (authHeader?.length !== 2) {
    return res.json({ message: "route is protected" });
  }

  const token = authHeader[1];
  try {
    const jwtPayload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await usersModel.findOne({ _id: jwtPayload.id }, "-password");
    req.user = user;
    next();
  } catch (error) {
    return res.json(error);
  }
};
