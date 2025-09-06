import OpenAI from "openai";



const SYSTEM_PROMPT = {
  role: "system",
  content: "Behave like a programming teacher and your answes should be simple and small"
}

const TITLE_PROMPT
 = {
  role:"system",
  content:"Generate a title for the conversation in not more than 4 words"
 }

let openai;
const initAIAssistant = async (cb) => {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  cb();
};



const generateContent = async (prompt, modelName, messages = []) => {

  const newPrompt = {
    role:'user',
    content:prompt
  }
  const completion = await openai.chat.completions.create({
    model: modelName,
    messages: [SYSTEM_PROMPT, ...messages, newPrompt],
  });
  return completion.choices[0].message.content;
}


const generateTitle = async (messages) => {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [TITLE_PROMPT, ...messages],
  });
  return completion.choices[0].message.content;
}
  
   




export default {
  initAIAssistant,
  generateContent,
  generateTitle
}