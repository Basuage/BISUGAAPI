const express = require("express");

const router = express.Router();

const { items } = require("../storage");

router.get("/", (req, res) => {
  res.json(items);
});

router.get("/:id", (req, res) => {
  const singleItem = items.find(
    item => item.itemId === parseInt(req.params.id)
  );

  if (!singleItem) {
    return res.status(404).json({
      error: "Item does not exist"
    });
  }

  res.json(singleItem);
});

module.exports = router;