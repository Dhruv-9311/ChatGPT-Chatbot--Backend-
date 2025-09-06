import express from 'express';
import * as conversationController from '../controllers/conversationController.js';

const conversationRouter = express.Router();
conversationRouter.get('/conversation', conversationController.getConversation);
conversationRouter.post('/conversation', conversationController.newConversation);
conversationRouter.put('/conversation/:_id', conversationController.newMessage);
conversationRouter.delete('/conversation/:_id', conversationController.deleteConversation);

export default conversationRouter;
