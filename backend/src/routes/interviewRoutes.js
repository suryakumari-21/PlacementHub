const express = require("express");

const router = express.Router();

const {
  addInterview,
  getInterviews,
  deleteInterview
} = require("../controllers/interviewController");

router.post("/", addInterview);

router.get("/", getInterviews);

router.delete("/:id", deleteInterview);

module.exports = router;