const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

router.get("/test", (req, res) => {
  res.json({
    message: "Auth Route Working",
  });
});



router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/login-test", (req, res) => {
  res.send("LOGIN ROUTE FILE UPDATED");
});
module.exports = router;