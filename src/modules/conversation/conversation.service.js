import {
    conversationCollection,
    friendRequestCollection
} from "../../db/db.js";

const createConversation = async (conversationData) => {
    const { chatId, participants, messages } = conversationData;

    if (!chatId || !Array.isArray(participants) || participants.length < 2) {
        return {
            statusCode: 400,
            data: {
                success: false,
                message: "chatId এবং অন্তত দুজন participants প্রয়োজন।"
            }
        };
    }

    const existingChat = await conversationCollection.findOne({
        $or: [
            { chatId },
            { participants: { $all: participants } }
        ]
    });

    if (existingChat) {
        if (friendRequestCollection) {
            await friendRequestCollection.deleteOne({
                participants: { $all: participants }
            });
        }

        return {
            statusCode: 200,
            data: {
                message: "Chat already exists",
                chatId: existingChat.chatId,
                insertedId: existingChat._id,
                existing: true
            }
        };
    }

    const newConversation = {
        chatId,
        participants,
        messages: Array.isArray(messages) ? messages : [],
        createdAt: new Date().toISOString()
    };

    if (friendRequestCollection) {
        await friendRequestCollection.deleteOne({
            participants: { $all: participants }
        });
    }

    const result = await conversationCollection.insertOne(newConversation);

    return {
        statusCode: 201,
        data: result
    };
};

const getUserConversations = async (idCard) => {
    return await conversationCollection
        .find({ participants: idCard })
        .toArray();
};

const getSingleConversation = async (chatId) => {
    return await conversationCollection.findOne({ chatId });
};

const getConversationMessages = async (chatId) => {
    const chat = await conversationCollection.findOne({ chatId });
    return chat || { messages: [] };
};

const sendMessage = async (chatId, messageData) => {
    return await conversationCollection.updateOne(
        { chatId },
        {
            $push: {
                messages: messageData
            }
        }
    );
};

const deleteMessage = async (chatId, timestamp) => {
    const result = await conversationCollection.updateOne(
        { chatId },
        {
            $pull: {
                messages: { timestamp }
            }
        }
    );

    if (result.modifiedCount === 0) {
        return {
            statusCode: 404,
            data: {
                message: "Message not found or already deleted"
            }
        };
    }

    return {
        statusCode: 200,
        data: {
            message: "Message deleted successfully",
            result
        }
    };
};

export const conversationService = {
    createConversation,
    getUserConversations,
    getSingleConversation,
    getConversationMessages,
    sendMessage,
    deleteMessage
};