const rate_limit = require("express-rate-limit");

const ai_rate_limiter = rate_limit({
    windowMs: 60 * 1000, // 1 minute
    max: 1, // Limit each IP to 5 requests per `window` (here, per minute)
    keyGenerator: (req) => {
        return req.ip;
    },
    handler: (req, res) => {
        return res.status(429).json({
            message: "Too many requests from this IP, please try again after a minute"
        });
    }
});

module.exports = ai_rate_limiter;