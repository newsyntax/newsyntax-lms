module.exports = async (req, res, next) => {
  if (!req.user) {
    return res.json({ message: "unAuthorized user" });
  }

  if (req.user.role === "ADMIN") {
    return next();
  }
  return res.json({ message: "unAuthorized user" });
};
