const express = require("express");
const router = express.Router();
const controller = require("../controllers/invoice.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

router.get("/", protect, controller.getInvoices);
router.get("/stats", protect, controller.getInvoiceStats);
router.get("/:id", protect, controller.getInvoice);
router.post("/", protect, authorize("admin", "sales", "account"), controller.createInvoice);
router.put("/:id", protect, authorize("admin", "sales", "account"), controller.updateInvoice);
router.post("/:id/payment", protect, authorize("admin", "account"), controller.recordPayment);
router.delete("/:id", protect, authorize("admin"), controller.deleteInvoice);

module.exports = router;
