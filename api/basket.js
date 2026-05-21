const express = require("express");

const router = express.Router();

const { basket, items } = require("../storage");

router.get("/", (req, res) => {
  res.json(basket);
});

router.post("/", (req, res) => {
  const selectedItem = items.find(
    item => item.itemId === req.body.itemId
  );

  if (!selectedItem) {
    return res.status(404).json({
      error: "Selected Product not Available"
    });
  }

  basket.push(selectedItem);

  res.json({
    message: "Product added to basket",
    basket
  });
});

module.exports = router;