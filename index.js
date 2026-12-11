const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const mongoose = require('mongoose'); // Add this line

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')
  .then(() => {
    console.log("Connection to MongoDB successful");
  })
  .catch(err => {
    console.log("Error connecting to MongoDB:");
    console.log(err);
  });

// View engine setup
app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// Routes
const listingRoutes = require("./routes/listing");
const reviewRoutes = require("./routes/review");

app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);

app.get("/", (req, res) => {
  res.render("home");
});

// 404 handler - add this before app.listen
app.all("*", (req, res) => {
  res.status(404).send("Page not found!");
});

// Error handler - add this before app.listen
app.use((err, req, res, next) => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  const message = err.message || "Something went wrong!";
  res.status(statusCode).send(message);
});

// Listen on port
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
