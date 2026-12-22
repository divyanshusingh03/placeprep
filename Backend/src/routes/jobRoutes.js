const express = require("express");
const { createJob, updateJob, getAllJobs } = require("../controllers/jobController");
const authMiddleware = require("../middlewares/authMiddleware");
const authorizeRole = require("../middlewares/authorizeRole");
const router = express.Router();

router.post("/", authMiddleware, authorizeRole("admin"), createJob);
router.patch("/:id", authMiddleware, authorizeRole("admin"), updateJob);
router.get("/", authMiddleware, getAllJobs);

module.exports = router;