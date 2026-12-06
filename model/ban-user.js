const mongoose = require("mongoose");
const schema = mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const model = mongoose.model("BanUser", schema);
module.exports = model;
