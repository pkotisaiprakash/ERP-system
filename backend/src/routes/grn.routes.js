const express = require("express");
const router = express.Router();
const controller = require("../controllers/grn.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

router.get("/", protect, controller.getGRNs);
router.get("/stats", protect, controller.getGRNStats);
router.get("/:id", protect, controller.getGRN);
router.post("/", protect, authorize("admin", "inventory"), controller.createGRN);
router.put("/:id", protect, authorize("admin", "inventory"), controller.updateGRN);
router.delete("/:id", protect, authorize("admin"), controller.deleteGRN);

module.exports = router;
