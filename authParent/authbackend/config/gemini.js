async function get_gemini_client(){
    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
        apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    if(!ai){
        throw new Error("Failed to initialize Google GenAI client");
    }
    else console.log("AI connected succesfully");
    return ai;
}

module.exports = {
    get_gemini_client
}