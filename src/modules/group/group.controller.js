import { createGroupService } from './group.service.js';

const createGroup = async (req, res) => {
    try {
        const result = await createGroupService.createGroup(req.body);
        res.status(201).send(result);
    } catch (error) {
        res.status(500).send({ message: 'Error inserting group', error: error.message });
    }
};

const getAllGroups = async (req, res) => {
    try {
        const result = await createGroupService.getAllGroups();
        res.status(200).send(result);
    } catch (error) {
        res.status(500).send({ message: 'Error fetching groups', error: error.message });
    }
};

const getUserGroups = async (req, res) => {
    try {
        const userEmail = decodeURIComponent(req.params.email);
        const groups = await createGroupService.getGroupsByUserEmail(userEmail);
        res.status(200).send(groups);
    } catch (error) {
        console.error('Failed to fetch user groups:', error);
        res.status(500).send({ message: 'Internal server error', error: error.message });
    }
};

const getGroupMembers = async (req, res) => {
    try {
        const id = decodeURIComponent(req.params.groupId);
        const members = await createGroupService.getGroupMembers(id);
        if (!members) {
            return res.status(404).send({ message: 'Group not found' });
        }
        res.status(200).send(members);
    } catch (error) {
        res.status(500).send({ message: 'Error fetching members', error: error.message });
    }
};

const updateBgImage = async (req, res) => {
    try {
        const groupId = decodeURIComponent(req.params.groupId);
        const { bgImage } = req.body;

        const result = await createGroupService.updateGroupBgImage(groupId, bgImage);

        if (result.matchedCount === 0) {
            return res.status(404).send({ message: 'Group not found' });
        }

        res.status(200).send({ message: 'Theme image updated successfully', result });
    } catch (error) {
        res.status(500).send({ message: 'Failed to update theme image', error: error.message });
    }
};

const getGroupById = async (req, res) => {
    try {
        const id = decodeURIComponent(req.params.groupId);
        const result = await createGroupService.getGroupById(id);
        if (!result) {
            return res.status(404).send({ message: 'The group is not found' });
        }
        res.status(200).send(result);
    } catch (error) {
        res.status(500).send({ message: 'Error fetching group', error: error.message });
    }
};

const uploadFile = (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        res.status(200).json({ filename: req.file.filename });
    } catch (error) {
        res.status(500).json({ message: 'File upload failed', error: error.message });
    }
};

const addMessage = async (req, res) => {
    try {
        const id = decodeURIComponent(req.params.groupId);
        const newMessage = req.body;

        const result = await createGroupService.addMessageToGroup(id, newMessage);

        if (result.matchedCount === 0) {
            return res.status(404).send({ message: 'Group not found to add message' });
        }

        res.status(200).send({ message: 'Message added successfully', result });
    } catch (error) {
        res.status(500).send({ message: 'Failed to send message', error: error.message });
    }
};

const updatePhoto = async (req, res) => {
    try {
        const id = decodeURIComponent(req.params.groupId);
        const { photoUrl } = req.body;
        if (!photoUrl) {
            return res.status(400).send({ message: 'photoUrl is required' });
        }

        const result = await createGroupService.updateGroupPhoto(id, photoUrl);

        if (result.matchedCount === 0) {
            return res.status(404).send({ message: 'Group not found' });
        }

        res.status(200).send({
            message: 'Group photo updated successfully',
            result
        });
    } catch (error) {
        console.error('Failed to update group photo:', error);
        res.status(500).send({
            message: 'Failed to update group photo',
            error: error.message
        });
    }
};

const addMember = async (req, res) => {
    try {
        const id = decodeURIComponent(req.params.groupId);
        const { newMember } = req.body;
        if (!newMember) {
            return res.status(400).send({ message: 'New member data is required' });
        }

        const result = await createGroupService.addMemberToGroup(id, newMember);
        if (result.matchedCount === 0) {
            return res.status(404).send({ message: 'Group not found to add member' });
        }

        res.status(200).send({ message: 'Member added successfully', result });
    } catch (error) {
        console.error('Failed to add member:', error);
        res.status(500).send({
            message: 'Failed to add member',
            error: error.message
        });
    }
};

const removeMember = async (req, res) => {
    try {
        const groupId = decodeURIComponent(req.params.groupId);
        const memberEmail = decodeURIComponent(req.params.email);

        const result = await createGroupService.removeMemberFromGroup(groupId, memberEmail);

        res.status(200).send(result);
    } catch (error) {
        res.status(500).send({ message: 'Failed to remove member', error: error.message });
    }
};

export const createGroupController = {
    createGroup,
    getAllGroups,
    getUserGroups,
    getGroupMembers,
    updateBgImage,
    getGroupById,
    uploadFile,
    addMessage,
    updatePhoto,
    addMember,
    removeMember
};