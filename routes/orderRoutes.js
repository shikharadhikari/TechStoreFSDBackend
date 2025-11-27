const express = require("express");
const morgan = require("morgan");

const router = express.Router();

let orders = [];

router
  .route("/")
  .get((req, res, next) => {
    try {
      res.status(200).json({ success: true, orders
       });
    } catch (err) {
      next(err);
    }
  })
  .post((req, res, next) => {
    try {
      const { userId, productId } = req.body;
      if (!userId || !productId) {
        const err = new Error("userId and OrderId cannot be emtpty!");
        err.status = 400;
        throw err;
      }
      const newOrder = {
        id: orders
    .length + 1,
        userId: userId,
        productId: productId,
        time: new Date().toLocaleTimeString(),
      };
      orders
    .push(newOrder
    );
      res.status(201).json({
        success: true,
        message: "Order made successfully",
        newOrder,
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
      const index = orders
    .findIndex((Order) => Order.id === id);
      if (index != -1) {
        res.status(200).json({ success: true, Order: orders
        [index] });
      } else {
        const err = new Error("Order has not been created yet");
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
      const { OrderId } = req.body;
      if (!OrderId) {
        const err = new Error("OrderId cannot be empty!");
        err.status = 400;
        throw err;
      }
      const index = orders
    .findIndex((Order) => Order.id === id);

      if (index != -1) {
        orders
    [index].OrderId = OrderId;
        res.status(201).json({
          success: true,
          message: "Order updated!",
          Order: orders
        [index],
        });
      } else {
        const err = new Error("Order has not been created yet!");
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
      const index = orders
    .findIndex((Order) => Order.id === id);
      if (index != -1) {
        const delOrder = orders
    .splice(index, 1);
        res
          .status(200)
          .json({ success: true, message: "Order has been removed!", delOrder });
      } else {
        const err = new Error("Order has not been created yet!");
        err.status = 404;
        throw err;
      }
    } catch (err) {
      next(err);
    }
  });

module.exports = router;
