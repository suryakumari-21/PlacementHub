const express = require("express");

const router = express.Router();

const {
  addOA,
  getOAs,
  deleteOA
} = require("../controllers/oaController");

router.post("/", addOA);

router.get("/", getOAs);

router.delete("/:id", deleteOA);

module.exports = router;