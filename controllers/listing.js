const Listing = require("../models/listing");

module.exports.index = async (req, res, next) => {
  try {
    const allListings = await Listing.find();
    res.render("./listings/index.ejs", {allListings, category: null});
  } catch (err) {
    console.error("Error fetching listings:", err);
    res.status(500).send("Error fetching listings");
  }
};

// The filtered_index already has try-catch, which is good!

module.exports.search_bar = async(req, res, next) => {
  try {
    const query = req.query.query.trim(); 
    
    const searchResults = await Listing.find({
      title: { $regex: query, $options: 'i' } // Case-insensitive search
    });

    res.render('./listings/index.ejs', { allListings: searchResults, category: 'Search Results' });
  } catch (err) {
    console.error("Error searching listings:", err);
    res.status(500).send("Error searching listings");
  }
};

module.exports.showListing = async (req, res, next) => {
  try {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    if(!listing) {
      return res.status(404).send("Listing not found");
    }
    res.render("./listings/show.ejs", {listing});
  } catch (err) {
    console.error("Error fetching listing:", err);
    res.status(500).send("Error fetching listing");
  }
};

module.exports.CreateNewListing = async (req, res, next) => {
  try {
    let {title, description, image, price, location, country} = req.body;
    let newl = new Listing({title, description, price, location, country});
    newl.categories = req.body.categories || [];
    if (req.body.image) {
      newl.image = {
        url: req.body.image,
        filename: "default-image"
      };
    }
    await newl.save();
    res.redirect("/listings");
  } catch (err) {
    console.error("Error creating listing:", err);
    res.status(500).send("Error creating listing");
  }
};

module.exports.renderNewForm = (req, res) => {
    res.render("./listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    if(!listing) {
        return res.redirect("/listings");
    }
    res.render("./listings/show.ejs", {listing});
};

module.exports.CreateNewListing = async (req, res) => {
    let {title, description, image, price, location, country} = req.body;
    let newl = new Listing({title, description, price, location, country});
    newl.categories = req.body.categories;
    if (req.body.image) {
        newl.image = {
            url: req.body.image,
            filename: "default-image"
        };
    }
    await newl.save();
    res.redirect("/listings");
};

module.exports.editListingForm = async (req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing) {
        return res.redirect("/listings");
    }
    res.render("./listings/edit.ejs", {listing});
};

module.exports.updateListingData = async (req, res) => {
    let {id} = req.params;
    let {title, description, image, price, location, country} = req.body;
    let listing = await Listing.findByIdAndUpdate(id, {title, description, price, location, country});
    
    if (req.body.image) {
        listing.image = {
            url: req.body.image,
            filename: "updated-image"
        };
    }
    
    listing.categories = req.body.categories;
    await listing.save();
    res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
};

