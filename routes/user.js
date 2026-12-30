const express = require("express");
const router = express.Router();
const User = require("../modals/user.js");
const wrapAsysnc = require("../utils/wrapAsysnc.js");
const passport = require("passport");
const {saveRedirectUrl} = require("../middlewere.js");

router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
})


router.post("/signup", wrapAsysnc(async (req, res, next) => {
    try {
        let { username, email, password } = req.body;

        const newUser = new User({ email, username });

        let registeredUser = await User.register(newUser, password);

        console.log(registeredUser);

        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }

            req.flash("success", "Welcome to Stayora!");
            return res.redirect("/listings");
        });

    } catch (e) {
        req.flash("error", e.message);
        return res.redirect("/signup");
    }
}));


router.get("/login",(req,res)=>{
    res.render("users/login.ejs");
})

router.post("/login",
             saveRedirectUrl,
            passport.authenticate("local",
            {failureRedirect: '/login',
            failureFlash:true
         }),
             async(req,res)=>{
req.flash("success","welcome to stayora  you are successfully logged in");
 let redirectUrl = res.locals.redirectUrl ;

        delete req.session.redirectUrl;
res.redirect(redirectUrl || "/listings");  
})

//logout

router.get("/logout",(req,res,next)=>{
req.logout((err)=>{
    if(err){
       return next(err);
    }
    req.flash("success","you are logged out !");
    res.redirect("/listings");
})
});

module.exports =  router;
