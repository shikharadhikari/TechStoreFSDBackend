const express = require("express");
const morgan = require("morgan");

const router = express.Router();

let users = [];

router
  .route("/")
  .get((req, res, next) => {
    try {
      res.status(200).json({ success: true, users });
    } catch (err) {
      next(err);
    }
  })
  .post((req, res, next) => {
    try {
      const { name, email, phno, password } = req.body;
      if (!name || !email || !phno) {
        const err = new Error("Name, Email, Phno cannot be emtpty!");
        err.status = 400;
        throw err;
      }
      const newUsers = {
        id: users.length + 1,
        name: name,
        email: email,
        phno: phno,
        password: password,
        time: new Date().toLocaleTimeString(),
      };
      users.push(newUsers);
      res.status(201).json({
        success: true,
        message: "user added successfully",
        newUsers,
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
      const index = users.findIndex((user) => user.id === id);
      if (index != -1) {
        res.status(200).json({ success: true, user: users[index] });
      } else {
        const err = new Error("user has not been created yet");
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
      const { email } = req.body;
      if (!email) {
        const err = new Error("email cannot be empty!");
        err.status = 400;
        throw err;
      }
      const index = users.findIndex((user) => user.id === id);

      if (index != -1) {
        users[index].email = email;
        res.status(201).json({
          success: true,
          message: "user updated!",
          user: users[index],
        });
      } else {
        const err = new Error("user has not been created yet!");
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
      const index = users.findIndex((user) => user.id === id);
      if (index != -1) {
        const deluser = users.splice(index, 1);
        res
          .status(200)
          .json({ success: true, message: "user has been removed!", deluser });
      } else {
        const err = new Error("user has not been created yet!");
        err.status = 404;
        throw err;
      }
    } catch (err) {
      next(err);
    }
  });

module.exports = router;
