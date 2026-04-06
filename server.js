const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB (only for users)
mongoose.connect("mongodb://127.0.0.1:27017/careerDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// USER MODEL
const User = mongoose.model("User", {
    username: String,
    password: String,
    interest: String
});

// PASSWORD VALIDATION
function isValidPassword(password){
return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);
}

// REGISTER
app.post("/register", async (req,res)=>{
const {username,password} = req.body;

if(!isValidPassword(password)){
return res.send("Password must be 6+ chars & include number");
}

const hashedPassword = await bcrypt.hash(password, 10);
await new User({username,password:hashedPassword}).save();

res.send("Registered Successfully");
});

// LOGIN
app.post("/login", async (req,res)=>{
const {username,password} = req.body;

const user = await User.findOne({username});
if(!user) return res.send("Invalid");

const match = await bcrypt.compare(password, user.password);
match ? res.send(user) : res.send("Invalid");
});

// SAVE INTEREST
app.post("/interest", async (req,res)=>{
const {username,interest} = req.body;
await User.updateOne({username},{interest});
res.send("Saved");
});

// ================= RECOMMENDATION =================
app.get("/recommend/:interest",(req,res)=>{

let result;

// MPC
if(req.params.interest==="mpc"){
result={
path:"Intermediate MPC",
next:"B.Tech",
job:"Software Engineer",
salary:"4L - 20L",
colleges:[
{name:"IIT Hyderabad",location:"Hyderabad",package:"15L",link:"https://www.iith.ac.in"},
{name:"IIT Madras",location:"Chennai",package:"18L",link:"https://www.iitm.ac.in"},
{name:"IIT Bombay",location:"Mumbai",package:"20L",link:"https://www.iitb.ac.in"},
{name:"IIT Delhi",location:"Delhi",package:"19L",link:"https://home.iitd.ac.in"},
{name:"NIT Warangal",location:"Warangal",package:"10L",link:"https://www.nitw.ac.in"},
{name:"IIIT Hyderabad",location:"Hyderabad",package:"18L",link:"https://www.iiit.ac.in"},
{name:"JNTU Hyderabad",location:"Hyderabad",package:"6L",link:"https://jntuh.ac.in"},
{name:"VNR VJIET",location:"Hyderabad",package:"7L",link:"https://vnrvjiet.ac.in"},
{name:"CBIT",location:"Hyderabad",package:"7L",link:"https://cbit.ac.in"},
{name:"MGIT",location:"Hyderabad",package:"6L",link:"https://mgit.ac.in"},
{name:"KL University",location:"Vijayawada",package:"6L",link:"https://www.kluniversity.in"},
{name:"GITAM",location:"Vizag",package:"6L",link:"https://www.gitam.edu"},
{name:"Andhra University",location:"Vizag",package:"5L",link:"https://www.andhrauniversity.edu.in"},
{name:"JNTU Kakinada",location:"Kakinada",package:"5L",link:"https://www.jntuk.edu.in"},
{name:"SRKR",location:"Bhimavaram",package:"5L",link:"https://www.srkrec.edu.in"},
{name:"Vignan University",location:"Guntur",package:"5L",link:"https://vignan.ac.in"},
{name:"VR Siddhartha",location:"Vijayawada",package:"5L",link:"https://www.vrsiddhartha.ac.in"},
{name:"Gayatri Vidya Parishad",location:"Vizag",package:"5L",link:"https://www.gvpce.ac.in"},
{name:"Sasi Institute",location:"Tadepalligudem",package:"4L",link:"https://sasi.ac.in"},
{name:"Malla Reddy College",location:"Hyderabad",package:"5L",link:"https://mallareddyecw.com"}
]
};
}

// BIPC
else if(req.params.interest==="bipc"){
result={
path:"Intermediate BiPC",
next:"MBBS",
job:"Doctor",
salary:"5L - 25L",
colleges:[
{name:"AIIMS Delhi",location:"Delhi",package:"20L",link:"https://www.aiims.edu"},
{name:"AIIMS Bhopal",location:"Bhopal",package:"18L",link:"https://www.aiimsbhopal.edu.in"},
{name:"AIIMS Rishikesh",location:"Rishikesh",package:"18L",link:"https://aiimsrishikesh.edu.in"},
{name:"JIPMER",location:"Puducherry",package:"15L",link:"https://jipmer.edu.in"},
{name:"CMC Vellore",location:"Vellore",package:"14L",link:"https://www.cmch-vellore.edu"},
{name:"KMC Manipal",location:"Manipal",package:"13L",link:"https://manipal.edu/kmc-manipal.html"},
{name:"Osmania Medical College",location:"Hyderabad",package:"10L",link:"https://osmaniamedicalcollege.org"},
{name:"Gandhi Medical College",location:"Hyderabad",package:"9L",link:"https://gandhihospital.telangana.gov.in"},
{name:"Andhra Medical College",location:"Vizag",package:"9L",link:"https://amc.edu.in"},
{name:"SV Medical College",location:"Tirupati",package:"8L",link:"https://svmc.edu.in"},
{name:"AFMC",location:"Pune",package:"12L",link:"https://afmc.nic.in"},
{name:"KIMS",location:"Hyderabad",package:"10L",link:"https://www.kimshealthcare.com"},
{name:"Apollo Medical College",location:"Chennai",package:"8L",link:"https://www.apollohospitals.com"},
{name:"NIMS",location:"Hyderabad",package:"9L",link:"https://www.nims.edu.in"},
{name:"IMS BHU",location:"Varanasi",package:"11L",link:"https://www.bhu.ac.in"}
]
};
}

// MEC
else if(req.params.interest==="mec"){
result={
path:"Intermediate MEC",
next:"B.Com/BBA",
job:"Business",
salary:"3L - 15L",
colleges:[
{name:"SRCC",location:"Delhi",package:"12L",link:"https://www.srcc.edu"},
{name:"Hansraj College",location:"Delhi",package:"10L",link:"https://www.hansrajcollege.ac.in"},
{name:"Hindu College",location:"Delhi",package:"11L",link:"https://hinducollege.ac.in"},
{name:"Christ University",location:"Bangalore",package:"9L",link:"https://christuniversity.in"},
{name:"St Xavier's College",location:"Mumbai",package:"9L",link:"https://xaviers.edu"},
{name:"Symbiosis",location:"Pune",package:"9L",link:"https://www.symbiosis.ac.in"},
{name:"Loyola College",location:"Chennai",package:"8L",link:"https://loyolacollege.edu"},
{name:"NM College",location:"Mumbai",package:"8L",link:"https://nmcollege.in"},
{name:"Presidency College",location:"Bangalore",package:"7L",link:"https://presidencycollege.ac.in"},
{name:"Mount Carmel College",location:"Bangalore",package:"7L",link:"https://mccblr.edu.in"},
{name:"Osmania University",location:"Hyderabad",package:"6L",link:"https://www.osmania.ac.in"},
{name:"Andhra University",location:"Vizag",package:"6L",link:"https://www.andhrauniversity.edu.in"},
{name:"Kakatiya University",location:"Warangal",package:"5L",link:"https://kakatiya.ac.in"},
{name:"ICFAI",location:"Hyderabad",package:"6L",link:"https://www.icfaiuniversity.in"},
{name:"GITAM Business School",location:"Vizag",package:"6L",link:"https://www.gitam.edu"}
]
};
}

// DIPLOMA
else if(req.params.interest==="diploma"){
result={
path:"Diploma",
next:"B.Tech Lateral",
job:"Technician",
salary:"2L - 6L",
colleges:[
{name:"Govt Polytechnic Hyderabad",location:"Hyderabad",package:"4L",link:"https://dte.telangana.gov.in"},
{name:"Govt Polytechnic Vizag",location:"Vizag",package:"3.5L",link:"https://dte.ap.gov.in"},
{name:"Govt Polytechnic Vijayawada",location:"Vijayawada",package:"3.5L",link:"https://dte.ap.gov.in"},
{name:"S.V. Govt Polytechnic",location:"Tirupati",package:"3.8L",link:"https://svpolytechnic.edu.in"},
{name:"Andhra Polytechnic",location:"Kakinada",package:"4L",link:"https://andhrapolytechnic.edu.in"},
{name:"JNTU Polytechnic",location:"Hyderabad",package:"4L",link:"https://jntuh.ac.in"},
{name:"Annamacharya Polytechnic",location:"Rajampet",package:"3L",link:"https://aitsrajampet.ac.in"},
{name:"Govt Polytechnic Warangal",location:"Warangal",package:"3.5L",link:"https://dte.telangana.gov.in"}
]
};
}

// ITI
else if(req.params.interest==="iti"){
result={
path:"ITI",
next:"Job",
job:"Electrician",
salary:"1.5L - 5L",
colleges:[
{name:"Govt ITI Hyderabad",location:"Hyderabad",package:"3L",link:"https://iti.telangana.gov.in"},
{name:"Govt ITI Vijayawada",location:"Vijayawada",package:"2.5L",link:"https://iti.ap.gov.in"},
{name:"Govt ITI Vizag",location:"Vizag",package:"2.5L",link:"https://iti.ap.gov.in"},
{name:"Govt ITI Warangal",location:"Warangal",package:"2.8L",link:"https://iti.telangana.gov.in"},
{name:"Govt ITI Tirupati",location:"Tirupati",package:"2.5L",link:"https://iti.ap.gov.in"},
{name:"Govt ITI Kurnool",location:"Kurnool",package:"2.5L",link:"https://iti.ap.gov.in"}
]
};
}

// SHORT COURSES
else{
result={
path:"Short Courses",
job:"Freelancer",
salary:"1L - 4L",
colleges:[]
};
}

res.send(result);
});

// PROFILE
app.get("/profile/:username", async (req,res)=>{
res.send(await User.findOne({username:req.params.username}));
});

app.listen(3000,()=>console.log("Server running on port 3000"));