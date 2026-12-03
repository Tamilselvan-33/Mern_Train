const jwt = require("jsonwebtoken");

const authMiddleware = (req,res,next) => {

    try{
        const token = req.cookies.token;
        // console.log("Token from cookie : " , token);
        if(!token){
            return res.status(401).json({
                message : "AAccess denied. Please Loging first"
            });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch(err){
        console.error("Error in authentication : " , err.message);
        return res.status(401).json({
            message : "Invaid or expired token. Please login again"
        });
    }
}

module.exports = authMiddleware;