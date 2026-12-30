import { conversationService } from "./conversation.service.js";

const createConversation = async (req, res) => {
    try {
        const result = await conversationService.createConversation(req.body);
        return res.status(result.statusCode).send(result.data);
    } catch (error) {
        console.error("Error creating conversation:", error);
        return res.status(500).send({
            success: false,
            message: "Internal server error"
        });
    }
};

const getUserConversations = async (req, res) => {
    try {
        const idCard = decodeURIComponent(req.params.idCard);
        const result = await conversationService.getUserConversations(idCard);
        return res.status(200).send(result);
    } catch (error) {
        console.error("Error fetching user conversations:", error);
        return res.status(500).send({
            message: "Internal server error"
        });
    }
};

const getSingleConversation = async (req, res) => {
    try {
        const chatId = decodeURIComponent(req.params.chatId);
        const result = await conversationService.getSingleConversation(chatId);

        if (!result) {
            return res.status(404).send({ message: "Conversation not found" });
        }

        return res.status(200).send(result);
    } catch (error) {
        console.error("Error fetching conversation:", error);
        return res.status(500).send({
            message: "Internal server error"
        });
    }
};

const getConversationMessages = async (req, res) => {
    try {
        const chatId = decodeURIComponent(req.params.chatId);
        const result = await conversationService.getConversationMessages(chatId);
        return res.status(200).send(result);
    } catch (error) {
        console.error("Error fetching messages:", error);
        return res.status(500).send({
            message: "Error fetching messages"
        });
    }
};

const sendMessage = async (req, res) => {
    try {
        const chatId = decodeURIComponent(req.params.chatId);
        const result = await conversationService.sendMessage(chatId, req.body);

        if (result.matchedCount === 0) {
            return res.status(404).send({
                message: "Conversation not found"
            });
        }

        return res.status(200).send(result);
    } catch (error) {
        console.error("Error sending message:", error);
        return res.status(500).send({
            message: "Error sending message"
        });
    }
};

const deleteMessage = async (req, res) => {
    try {
        const chatId = decodeURIComponent(req.params.chatId);
        const timestamp = decodeURIComponent(req.params.timestamp);
        const result = await conversationService.deleteMessage(chatId, timestamp);

        return res.status(result.statusCode).send(result.data);
    } catch (error) {
        console.error("Error deleting message:", error);
        return res.status(500).send({
            message: "Failed to delete message",
            error: error.message
        });
    }
};

export const conversationController = {
    createConversation,
    getUserConversations,
    getSingleConversation,
    getConversationMessages,
    sendMessage,
    deleteMessage
};