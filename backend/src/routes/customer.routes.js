const express = require("express");
const router = express.Router();
const controller = require("../controllers/customer.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

router.get("/", protect, controller.getCustomers);
router.get("/stats", protect, controller.getCustomerStats);
router.get("/:id", protect, controller.getCustomer);
router.post("/", protect, authorize("admin", "sales"), controller.createCustomer);
router.put("/:id", protect, authorize("admin", "sales"), controller.updateCustomer);
router.delete("/:id", protect, authorize("admin"), controller.deleteCustomer);

module.exports = router;
