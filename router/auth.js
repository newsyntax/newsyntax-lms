const express = require("express");
const router = express.Router();
const controller = require("../controller/auth");

router.route("/signup").post(controller.signUp);

module.exports = router;
