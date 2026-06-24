const express = require("express");

const router = express.Router();

const {
  addResume,
  getResumes,
  deleteResume
} = require("../controllers/resumeController");

router.post("/", addResume);
router.get("/", getResumes);
router.delete("/:id", deleteResume);

module.exports = router;