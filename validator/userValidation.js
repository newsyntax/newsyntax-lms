const validator = require("fastest-validator");
const v = new validator();

const schema = {
  firstname: {
    type: "string",
  },
  lastname: {
    type: "string",
  },
  username: {
    type: "string",
  },
  phone: {
    type: "string",
  },
  email: {
    type: "string",
  },
  role: {
    type: "string",
    default: "USER",
  },
  password: {
    type: "string",
    min: 8,
    max: 16,
  },
  confirmpassword: {
    type: "equal",
    field: "password",
  },
  $$strict: true,
};

const check = v.compile(schema);
module.exports = check;
