const get_gemini_client = require("../config/gemini").get_gemini_client;


const ask_ai = async (req,res) => {
    try {
        const { qn } = req.body;

        if(!qn){
            return res.status(400).json({
                message : "Please provide a question"
            });
        }

        const ai = await get_gemini_client();

        const response = await ai.models.generateContent({
            model : "gemini-3.5-flash-lite",
            contents : qn
        });

        const answer = response.text;

        return res.status(200).json({
            message : "AI response generated successfully",
            answer : answer
        });

    } catch (err) {
        console.error("Error in generating AI response : " , err.message);
        return res.status(500).json({
            message : "Internal server error"
        });
    }
}

module.exports = {
    ask_ai
}