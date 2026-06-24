const express = require("express");

const router = express.Router();

const {
  addApplication,
  getApplications,
  deleteApplication
} = require("../controllers/applicationController");

router.post("/", addApplication);

router.get("/", getApplications);

router.delete("/:id", deleteApplication);

module.exports = router;