
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");


// Basic setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));
app.engine("ejs", ejsMate);
// Routers
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);

// Database connection
let mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(mongo_url);
}

main()
.then(() => {
    console.log("connected to DB");
})
.catch((err) => {
    console.log(err);
});


// 404 Error
app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "PAGE NOT FOUND!"));
});


// Error handling middleware
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;

    res.status(statusCode).render("listings/error.ejs", { message });
});


// Server
app.listen(8080, () => {
    console.log("the server is listening to the port 8080");
});
