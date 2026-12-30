const express = require("express");
const router = express.Router();
const Listing = require("../modals/listing.js");
const wrapAsync = require("../utils/wrapAsysnc.js");
const {isOwner,isLoggedIn} =require("../middlewere.js")
const {validateListing} =require("../middlewere.js")






// Index route
router.get("/", wrapAsync(async (req, res) => {
    let allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
}));


// New route
router.get("/new",isLoggedIn, (req, res) => {
    res.render("listings/new.ejs");
});


// Show route
router.get("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).
    populate({
         path :"reviews",
         populate:{
            path:"author"
                  },
        }).
    populate("owner");
     if (!listing) {
        req.flash("error", "Listing you requested does not exist!");
        return res.redirect("/listings");
    }
    console.log(listing)
    res.render("listings/show.ejs", { listing });
}));


// Create route
router.post("/", validateListing, wrapAsync(async (req, res) => {
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;  
    await newListing.save();
    req.flash("success", "new listing created!");
    res.redirect("/listings");
}));


// Edit route
router.get("/:id/edit",isOwner,isLoggedIn, wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
}));


// Update route
router.put("/:id",isLoggedIn,isOwner,validateListing,wrapAsync(async (req, res) => {
   let { id } = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing });
     req.flash("success", "listing updated!");
    res.redirect(`/listings/${id}`);
}));


// Delete route
router.delete("/:id",isOwner,isLoggedIn, async (req, res, next) => {
    try {
        let { id } = req.params;

        console.log("1. DELETE ROUTE HIT");

        let deletedListing = await Listing.findByIdAndDelete(id);

        console.log("2. DATABASE RESULT:", deletedListing);

        req.flash("success", "Listing deleted!");

        return res.redirect("/listings");

    } catch (err) {
        console.log("DELETE ERROR:", err);
        next(err);
    }
});

module.exports = router;
