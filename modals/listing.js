const mongoose = require("mongoose");
const reviews = require("./reviews");
const { ref } = require("joi");
const Schema = mongoose.Schema;       

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: String,

    image: {
        filename: String,
        url: String
    },

    price: Number,
    location: String,
    country: String,
    reviews:[
        {
            type: Schema.Types.ObjectId,
            ref:"Review",
        },
    ],
    
});

listingSchema.post("findOneAndDelete",async()=>{
    if(listing){
        await Review.deleteMany({_id :{$in: Listing.reviews}});
    }
    
})

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;
//gg