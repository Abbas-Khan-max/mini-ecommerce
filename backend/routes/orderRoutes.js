const express = require("express");
const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");
const Product = require("../models/Product");
const router = express.Router();

// CREATE ORDER
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { products } = req.body;

    for (const item of products) {
      const product = await Product.findById(
        item._id
      );

      if (!product) {
        return res.status(404).json({
          message: `${item.name} not found`,
        });
      }

      if (
        product.countInStock < item.qty
      ) {
        return res.status(400).json({
          message: `${product.name} is out of stock`,
        });
      }

      product.countInStock -= item.qty;

      await product.save();
    }

    const order = await Order.create(
      req.body
    );

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// GET ALL ORDERS
router.get("/", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find();

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// UPDATE ORDER STATUS
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        {
          status: req.body.status,
        },
        {
          new: true,
        }
      );

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;