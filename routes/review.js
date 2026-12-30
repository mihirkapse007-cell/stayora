
const express = require("express");
const router = express.Router({ mergeParams: true });

const Listing = require("../modals/listing.js");
const Review = require("../modals/reviews.js");

const wrapAsync = require("../utils/wrapAsysnc.js");
const ExpressError = require("../utils/ExpressError.js");

const { reviewSchema } = require("../scema.js");
const {validateReview, isLoggedIn,isReviewAuthor} =require("../middlewere.js")


// Create review route
router.post("/", validateReview,isLoggedIn, wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.Review);
    newReview.author = req.user._id;
    console.log(newReview);
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();

    console.log("new review saved");
 req.flash("success", "new review created!");
    res.redirect(`/listings/${listing._id}`);
}));


// Delete review route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor, wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, {
        $pull: { reviews: reviewId }
    });

    await Review.findByIdAndDelete(reviewId);
 req.flash("success", "review deleted!");
    res.redirect(`/listings/${id}`);
}));


module.exports = router;
