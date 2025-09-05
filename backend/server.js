require("dotenv").config()
const express = require("express")
const app = express()
const PORT = process.env.PORT || 5000
const path = require("path")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const cookieParser = require("cookie-parser")
const supabaseurl = process.env.SUPABASEURL 
const supabasekey = process.env.SUPABASEKEY
const {createClient} = require("@supabase/supabase-js")
const supabase = createClient(supabaseurl,supabasekey)
const SECRETKEY = process.env.SECRETKEY
const cors = require("cors")

app.use(express.json())
app.use(express.static(path.join(__dirname,"public")))
app.set("view engine","ejs")
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.get("/",(req,res)=>{
    res.send("Hello World")
    console.log(supabase)
})
app.get("/register",(req,res)=>{
    res.render("register")
})
app.post("/register",async(req,res)=>{
    let {username,email,password} = req.body
    try{
        if(!email ||  !password || !username){
            res.redirect("/register")
            console.log("Email , Password and Username are specified!")
        }
        let {data:user} = await supabase
        .from("users")
        .select("username")
        .eq("username",username)
        .single()
        if(user){
            res.redirect("/register")
        }
        else{
            let salt = await bcrypt.genSalt(12)
            let hash = await bcrypt.hash(password,salt)
            let {data:user,error} = await supabase
            .from("users")
            .insert([{
                username:username,
                email:email,
                password:hash
            }]) 
            if(error){
                throw error
            }
            else{
                res.redirect("/login")
            }
        }
    }
    catch(err){
        res.redirect("/register")
    }
})

app.get("/login",(req,res)=>{
    res.render("login")
})

app.post("/login",async(req,res)=>{
    let {email,password} = req.body
    try{
        if(!email || !password){
            res.redirect("/login")
        }
        let {data:user} = await supabase
        .from("users")
        .select("*")
        .eq("email",email)
        .single()
        if(!user){
            res.redirect("/register")
        }
        else{
            const valid = await bcrypt.compare(password,user.password)
            if(!valid){
                res.redirect("/login")
            }
            else{
                let token = jwt.sign({email},SECRETKEY)
                res.cookie("token",token)
                res.redirect("/profile")
            }
        }
    }
    catch(err){
        res.redirect("/login")
    }
})
app.get("/logout",(req,res)=>{
    res.cookie("token","")
    res.redirect("/login")
})

// Custom Protected Middleware 
function isloggedin(req,res,next){
    if(req.cookies.token===""){
        res.redirect("/login")
        next()
    }
    else{
        let data = jwt.verify(req.cookies.token,SECRETKEY)
        req.user = data
        next()
    }
}

// Protected Route 
app.get("/profile",isloggedin,async(req,res)=>{
    let {data:user} = await supabase
    .from("users")
    .select("*")
    .eq("email",req.user.email)
    .single()
    console.log(user)
    res.render("profile",{user})
})
app.get("/homepage",(req,res)=>{
    res.render("homepage")
})
app.get("/chat",isloggedin,(req,res)=>{
    res.render("chat")
})
app.use(cors({
  origin: [
    'http://localhost:5000',
    'https://your-frontend-domain.vercel.app'
  ],
  credentials: true
}));
app.listen(PORT,()=>{
    console.log(`App is listening at ${PORT}`)
})
