import express from "express";
import { conversationController } from "./conversatio.controller.js";
import { verifyFirebaseToken } from "../../Middleware/verifyFirebaseToken.js";


const conversasionRoutes = express.Router();

// Create Conversation
conversasionRoutes.post("/", verifyFirebaseToken, conversationController.createConversation);

// Get All User Conversations
conversasionRoutes.get("/:idCard", verifyFirebaseToken, conversationController.getUserConversations);

// Get Single Conversation
conversasionRoutes.get("/chat/:chatId", verifyFirebaseToken, conversationController.getSingleConversation);

// Get Conversation Messages
conversasionRoutes.get("/user/:chatId", verifyFirebaseToken, conversationController.getConversationMessages);

// Send Message
conversasionRoutes.post("/:chatId/messages", verifyFirebaseToken, conversationController.sendMessage);

// Delete Message
conversasionRoutes.delete("/:chatId/messages/:timestamp", verifyFirebaseToken, conversationController.deleteMessage);

export default conversasionRoutes;