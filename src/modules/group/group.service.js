import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { allGroupCollection } from '../../db/db.js';

const uploadDir = 'uploads/';
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

export const upload = multer({ storage });

const createGroup = async (data) => {
    return allGroupCollection.insertOne(data);
};

const getAllGroups = async () => {
    return allGroupCollection.find().toArray();
};

const getGroupsByUserEmail = async (userEmail) => {
    return allGroupCollection.find({ 'members.email': userEmail }).toArray();
};

const getGroupMembers = async (groupId) => {
    const group = await allGroupCollection.findOne({ groupId });
    if (!group) return null;
    return group.members;
};

const updateGroupBgImage = async (groupId, bgImage) => {
    return allGroupCollection.updateOne(
        { groupId },
        { $set: { themeImage: bgImage } }
    );
};

const getGroupById = async (groupId) => {
    return allGroupCollection.findOne({ groupId });
};

const addMessageToGroup = async (groupId, newMessage) => {
    const currentTime = newMessage.timestamp || new Date().toISOString();
    const messageWithTime = {
        ...newMessage,
        timestamp: currentTime
    };

    const filter = { groupId };
    const updateDoc = {
        $push: {
            messages: messageWithTime
        },
        $set: {
            lastMessage: newMessage.sms || newMessage.message || 'Sent a message',
            updatedAt: currentTime
        }
    };

    return allGroupCollection.updateOne(filter, updateDoc);
};

const updateGroupPhoto = async (groupId, photoUrl) => {
    return allGroupCollection.updateOne(
        { groupId },
        {
            $set: {
                photo: photoUrl,
                imageName: photoUrl
            }
        }
    );
};

const addMemberToGroup = async (groupId, newMember) => {
    return allGroupCollection.updateOne(
        { groupId },
        { $addToSet: { members: newMember } }
    );
};

const removeMemberFromGroup = async (groupId, memberEmail) => {
    return allGroupCollection.updateOne(
        { groupId },
        { $pull: { members: { email: memberEmail } } }
    );
};

export const createGroupService = {
    createGroup,
    getAllGroups,
    getGroupsByUserEmail,
    getGroupMembers,
    updateGroupBgImage,
    getGroupById,
    addMessageToGroup,
    updateGroupPhoto,
    addMemberToGroup,
    removeMemberFromGroup
};