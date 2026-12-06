const express = require("express");
const router = express.Router();
const controller = require("../controller/auth");

router.route("/signup").post(controller.signUp);
router.route("/signin").post(controller.singIn);

module.exports = router;
