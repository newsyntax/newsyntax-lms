const express = require("express");
const router = express.Router();
const controller = require("../controller/user");

router.route("/ban/:id").post(controller.banUser).delete(controller.UnBanUser);

module.exports = router;
