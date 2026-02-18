const express = require("express");
const router = express.Router();
const controller = require("../controllers/salesOrder.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

router.get("/", protect, controller.getSalesOrders);
router.get("/stats", protect, controller.getSalesOrderStats);
router.get("/:id", protect, controller.getSalesOrder);
router.post("/", protect, authorize("admin", "sales"), controller.createSalesOrder);
router.put("/:id", protect, authorize("admin", "sales"), controller.updateSalesOrder);
router.delete("/:id", protect, authorize("admin"), controller.deleteSalesOrder);

module.exports = router;
