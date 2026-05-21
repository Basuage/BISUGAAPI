const express = require("express");

const app = express();

app.use(express.json());

const itemApi = require("./api/items");
const customerApi = require("./api/customers");
const basketApi = require("./api/basket");
const purchaseApi = require("./api/purchases");

app.use("/items", itemApi);
app.use("/customers", customerApi);
app.use("/basket", basketApi);
app.use("/purchases", purchaseApi);

app.get("/", (req, res) => {
  res.send("Online Store API Active Basuage");
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Application running on port ${PORT}`);
});