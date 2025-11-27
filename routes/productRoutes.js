const express = require("express");
const morgan = require("morgan");

const router = express.Router();

let products = [];

router
  .route("/")
  .get((req, res, next) => {
    try {
      res.status(200).json({ success: true, products });
    } catch (err) {
      next(err);
    }
  })
  .post((req, res, next) => {
    try {
      const { name, price } = req.body;
      if (!name || !price) {
        const err = new Error("Name and Price cannot be emtpty!");
        err.status = 400;
        throw err;
      }
      const newProduct = {
        id: products.length + 1,
        name: name,
        price: price,
        time: new Date().toLocaleTimeString(),
      };
      products.push(newProduct);
      res.status(201).json({
        success: true,
        message: "Product added successfully",
        newProduct,
      });
    } catch (err) {
      next(err);
    }
  });

router
  .route("/:id")
  .get((req, res, next) => {
    try {
      const id = parseInt(req.params.id);
      const index = products.findIndex((product) => product.id === id);
      if (index != -1) {
        res.status(200).json({ success: true, product: products[index] });
      } else {
        const err = new Error("product has not been created yet");
        err.status = 404;
        throw err;
      }
    } catch (err) {
      next(err);
    }
  })
  .put((req, res, next) => {
    try {
      const id = parseInt(req.params.id);
      const { price } = req.body;
      if (!price) {
        const err = new Error("Price cannot be empty!");
        err.status = 400;
        throw err;
      }
      const index = products.findIndex((product) => product.id === id);

      if (index != -1) {
        products[index].price = price;
        res.status(201).json({
          success: true,
          message: "product updated!",
          product: products[index],
        });
      } else {
        const err = new Error("product has not been created yet!");
        err.status = 404;
        throw err;
      }
    } catch (err) {
      next(err);
    }
  })
  .delete((req, res, next) => {
    try {
      const id = parseInt(req.params.id);
      const index = products.findIndex((product) => product.id === id);
      if (index != -1) {
        const delproduct = products.splice(index, 1);
        res
          .status(200)
          .json({ success: true, message: "product has been removed!", delproduct });
      } else {
        const err = new Error("product has not been created yet!");
        err.status = 404;
        throw err;
      }
    } catch (err) {
      next(err);
    }
  });

module.exports = router;
