const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");
const listingController = require("../controllers/listing.js");

// Index, Create routes
router.route("/")
    .get(listingController.index)
    .post(listingController.CreateNewListing);
    
// New route
router.get("/new", listingController.renderNewForm);

// Search bar
router.get("/search", listingController.search_bar);

// Show, update & delete route
router.route("/:id")
    .get(listingController.showListing)
    .put(listingController.updateListingData)
    .delete(listingController.deleteListing);

// Edit 
router.get("/:id/edit", listingController.editListingForm);

// Filtered index page
router.get("/filter/:category", listingController.filtered_index);

module.exports = router;