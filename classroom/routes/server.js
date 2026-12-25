const express = require("express");
const app = express();
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

const sessionOption = ({
    secret:"mysupersecretstring",
    resave:false,
    saveUninitialized:true,
});
app.use(flash());

app.use(session(sessionOption));

app.get("/register",(req,res)=>{
    
    let {name ="anomonous"} = req.query;
    req.session.name =name;
    
    if(name=="anomonous"){
        req.flash("error","user not registered");
    }else{
        req.flash("success","user registered successfully");
    }
    console.log(req.session.name);
    res.redirect("/hello");
});

app.get("/reqcount",(req,res)=>{
    if(req.session.count){
     req.session.count++
    }else{
        req.session.count=1;
    }

    res.send(`the request count is ${req.session.count}`);

})

app.get("/test",(req,res)=>{
    res.send("test successfull");
});

app.listen(3000,()=>{
    console.log("server is listening to port 3000");
});

app.get("/hello",(req,res)=>{
    res.locals.msg = req.flash("success");
    res.locals.err = req.flash("error");
    res.render("page.ejs",{name : req.session.name });
})