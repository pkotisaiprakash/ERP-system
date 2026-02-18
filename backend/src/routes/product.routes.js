const express = require("express");
const router = express.Router();
const controller = require("../controllers/product.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

router.get("/", protect, controller.getProducts);
router.get("/categories", protect, controller.getCategories);
router.get("/stats", protect, controller.getProductStats);
router.get("/:id", protect, controller.getProduct);
router.post("/", protect, authorize("admin", "inventory"), controller.createProduct);
router.put("/:id", protect, authorize("admin", "inventory"), controller.updateProduct);
router.put("/:id/stock", protect, authorize("admin", "inventory"), controller.updateStock);
router.delete("/:id", protect, authorize("admin"), controller.deleteProduct);

module.exports = router;
