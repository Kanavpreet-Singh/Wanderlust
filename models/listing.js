const mongoose = require('mongoose');
const schema = mongoose.Schema;

const listingSchema = new schema({
    title: {type: String, required: true},
    description: {type: String, default: "No description provided"},
    image: {
        url: {type: String, default: "https://images.unsplash.com/photo-1625505826533-5c80aca7d8d1"},
        filename: {type: String, default: "default-image"}
    },
    price: {type: Number, default: 0, min: 0},
    location: {type: String, default: "Unknown"},
    country: {type: String, default: "Unknown"},
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    categories: [
        {
            type: String
        }
    ],
    createdAt: {type: Date, default: Date.now}
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;






