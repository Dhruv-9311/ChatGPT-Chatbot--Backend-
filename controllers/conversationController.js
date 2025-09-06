import Conversation from "../models/Conversation.js";
import chatgptService from "../service/chatgptService.js";

export const getConversation =async (req,res,next) => {
    const conversation = await Conversation.find();
    res.json(conversation)
}

export const newConversation = async (req,res,next) => {
  const {prompt,model} = req.body;
  console.log("Recieved prompt", prompt);
  const content = await chatgptService.generateContent(prompt,model);
  const messages= [{role: "user",content: prompt},{role:"assistant", content:content}]
  const title = await chatgptService.generateTitle(messages)
  const conversation = new Conversation({
    title,
    model,
    messages,
  });
  await conversation.save();
  res.status(201).json({conversation});
}

export const newMessage = async (req,res,next) => {
  const {_id} = req.params;
  const {prompt} = req.body;
  const conversation = await Conversation.findById(_id);
  if(!conversation){
    res.status(404).json({message: "Conversation not found"});
  }
  const content = await chatgptService.generateContent(prompt,conversation.model,conversation.messages);
  conversation.messages.push({role:"user",content:prompt});
  conversation.messages.push({role:"assistant",content:content});
  await conversation.save();
  res.json(conversation);

}

export const deleteConversation = async (req,res,next) => {
  const {_id} = req.params;
  await Conversation.findByIdAndDelete(_id);
  res.status(204).json({message: "Deleted Successfully"})
}