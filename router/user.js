const express = require("express");
const router = express.Router();
const controller = require("../controller/user");
const authMiddleware = require("../middleware/auth");
const isAdminMiddlware = require("../middleware/isAdmin");

router
  .route("/ban/:id")
  .post(authMiddleware, isAdminMiddlware, controller.banUser)
  .delete(authMiddleware, isAdminMiddlware, controller.UnBanUser);
router
  .route("/ban")
  .get(authMiddleware, isAdminMiddlware, controller.getAllBannedUsers);
router.route("/").get(authMiddleware, isAdminMiddlware, controller.getAllUsers);

module.exports = router;
