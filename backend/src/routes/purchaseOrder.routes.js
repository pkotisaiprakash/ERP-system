const express = require("express");
const router = express.Router();
const controller = require("../controllers/purchaseOrder.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

router.get("/", protect, controller.getPurchaseOrders);
router.get("/stats", protect, controller.getPurchaseOrderStats);
router.get("/:id", protect, controller.getPurchaseOrder);
router.post("/", protect, authorize("admin", "purchase"), controller.createPurchaseOrder);
router.put("/:id", protect, authorize("admin", "purchase"), controller.updatePurchaseOrder);
router.delete("/:id", protect, authorize("admin"), controller.deletePurchaseOrder);

module.exports = router;
