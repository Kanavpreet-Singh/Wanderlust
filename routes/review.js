const express = require("express");
const router = express.Router({mergeParams: true});
const RevController = require("../controllers/review.js");

// Create reviews
router.post("/", RevController.createReview);

// Delete review Route
router.delete("/:reviewId", RevController.deleteReview);

module.exports = router;