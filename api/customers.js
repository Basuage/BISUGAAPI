const express = require("express");

const router = express.Router();

const { customers } = require("../storage");

router.get("/", (req, res) => {
  res.json(customers);
});

router.post("/", (req, res) => {
  const newCustomer = {
    customerId: customers.length + 1,
    username: req.body.username
  };

  customers.push(newCustomer);

  res.status(201).json({
    message: "Customer added successfully",
    customer: newCustomer
  });
});

module.exports = router;