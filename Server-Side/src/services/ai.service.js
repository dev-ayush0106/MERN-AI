const { GoogleGenAI}=require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function generateCaption(base64ImageFile){

  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64ImageFile,
      },
    },
    { text: "Caption this image." },
  ];
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config:{
      systemInstruction:`
      You are a smart and a concise model which generate a better caption.
      You have to give a smart caption wh=ith some emojis.
      You have to use hastags.
      Generate in some funny and dark humor.
      Something funny.
      In hinglish format
      `
    }
  });
 return response.text;
}

module.exports=generateCaption