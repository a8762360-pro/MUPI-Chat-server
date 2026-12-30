import { ObjectId } from 'mongodb';
import {
    friendRequestCollection,
    conversationCollection
} from '../../db/db.js';

const sendFriendRequest = async (data) => {
    return await friendRequestCollection.insertOne(data);
};

const getFriendRequests = async (idCard) => {
    return await friendRequestCollection.find({ 'participants.1': idCard }).toArray();
};

const getSentFriendRequests = async (id) => {
    return await friendRequestCollection.find({ 'participants.0': id }).toArray();
};

const acceptFriendRequest = async (requestId, body = {}) => {
    const query = ObjectId.isValid(requestId)
        ? { _id: new ObjectId(requestId) }
        : { 'participants.0': requestId };

    const reqDoc = await friendRequestCollection.findOne(query);
    if (!reqDoc) {
        return { statusCode: 404, data: { message: 'Friend request not found' } };
    }

    if (conversationCollection && reqDoc.participants) {
        const chatId = body.chatId || reqDoc.participants.slice().sort().join('_');
        const existingChat = await conversationCollection.findOne({
            $or: [{ chatId }, { participants: { $all: reqDoc.participants } }]
        });

        if (!existingChat) {
            await conversationCollection.insertOne({
                chatId,
                participants: reqDoc.participants,
                messages: [],
                createdAt: new Date().toISOString()
            });
        }
    }

    const result = await friendRequestCollection.deleteOne(query);
    return {
        statusCode: 200,
        data: { message: 'Friend request accepted', result }
    };
};

const deleteFriendRequest = async (requestId) => {
    const query = ObjectId.isValid(requestId)
        ? { _id: new ObjectId(requestId) }
        : { 'participants.0': requestId };

    return await friendRequestCollection.deleteOne(query);
};

export const friendRequestService = {
    sendFriendRequest,
    getFriendRequests,
    getSentFriendRequests,
    acceptFriendRequest,
    deleteFriendRequest
};