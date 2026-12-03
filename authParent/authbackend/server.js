const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth.routes");
const aiRoutes = require("./routes/ai.routes");

// const connectAi = require("./config/gemini");


dotenv.config();


const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth",authRoutes);
app.use("/api/ai", aiRoutes);


connectDB();
// connectAi();

app.get("/" , (req,res) => {
    res.status(200).json({
        message : "Auth API is Running"
    })
});


const PORT = process.env.PORT || 5000;
app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT} http://localhost:${PORT}`);
});