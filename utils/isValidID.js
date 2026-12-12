const mongoose = require("mongoose");
module.exports = (id) => {
  const isValidID = mongoose.isValidObjectId(id);
  if (isValidID) {
    return;
  }
  return "invalid ID";
};
