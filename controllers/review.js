const Listing = require("../models/listing");
const Review = require("../models/reviews");

module.exports.createReview = async (req, res, next) => {
  try {
    let listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).send("Listing not found");
    }
    
    let {comment, rating} = req.body;
    let newrev = new Review({comment, rating});
    listing.reviews.push(newrev);

    await newrev.save();
    await listing.save();
    res.redirect(`/listings/${req.params.id}`);
  } catch (err) {
    console.error("Error creating review:", err);
    res.status(500).send("Error creating review");
  }
};

module.exports.deleteReview = async (req, res, next) => {
  try {
    let {id, reviewId} = req.params;
    
    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
  } catch (err) {
    console.error("Error deleting review:", err);
    res.status(500).send("Error deleting review");
  }
};