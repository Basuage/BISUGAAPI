const express = require("express");

const router = express.Router();

const { purchases, basket } = require("../storage");

router.get("/", (req, res) => {
  res.json(purchases);
});

router.post("/", (req, res) => {
  const totalCost = basket.reduce(
    (sum, product) => sum + product.cost,
    0
  );

  const newPurchase = {
    purchaseId: purchases.length + 1,
    products: [...basket],
    total: totalCost
  };

  purchases.push(newPurchase);

  basket.length = 0;

  res.status(201).json({
    message: "Purchase completed",
    purchase: newPurchase
  });
});

module.exports = router;