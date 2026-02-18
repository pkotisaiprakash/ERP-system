const express = require("express");
const router = express.Router();
const controller = require("../controllers/supplier.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

router.get("/", protect, controller.getSuppliers);
router.get("/:id", protect, controller.getSupplier);
router.post("/", protect, authorize("admin", "purchase"), controller.createSupplier);
router.put("/:id", protect, authorize("admin", "purchase"), controller.updateSupplier);
router.delete("/:id", protect, authorize("admin"), controller.deleteSupplier);

module.exports = router;
