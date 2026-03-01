// Inventory Management System Backend
// Tech Stack: Node.js, Express.js, MySQL
const { urlencoded } = require("body-parser");
const express = require("express");
const path = require("path");

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.get("/home", (req, res) => {
  res.render("home.ejs");
});
app.get("/material", (req, res) => {
  res.render("material.ejs");
});
app.get("/inventory", (req, res) => {
  res.render("dashboard.ejs");
});
app.get("/purchase", (req, res) => {
  res.render("product.ejs");
});
app.get("/product", (req, res) => {
  res.render("productDetail.ejs");
});
app.get("/supplier", (req, res) => {
  res.render("supplier.ejs");
});
app.listen(port, () => {
  console.log(`server is listening on port ${port}`);
});
