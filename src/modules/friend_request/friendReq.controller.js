import { friendRequestService } from './friend_req.service.js';

const sendFriendRequest = async (req, res) => {
    try {
        const response = await friendRequestService.sendFriendRequest(req.body);
        if (response && typeof response.statusCode === 'number') {
            return res.status(response.statusCode).send(response.data);
        }
        return res.status(201).send(response);
    } catch (error) {
        console.error('Failed to send friend request:', error);
        return res.status(500).send({
            success: false,
            message: 'Error sending friend request',
            error: error.message
        });
    }
};

const getFriendRequests = async (req, res) => {
    try {
        const idCard = decodeURIComponent(req.params.idCard);
        const requests = await friendRequestService.getFriendRequests(idCard);
        return res.status(200).send(requests);
    } catch (error) {
        console.error('Failed to fetch friend requests:', error);
        return res.status(500).send({
            message: 'Error fetching friend requests',
            error: error.message
        });
    }
};

const getSentFriendRequests = async (req, res) => {
    try {
        const id = decodeURIComponent(req.params.id);
        const requests = await friendRequestService.getSentFriendRequests(id);
        return res.status(200).send(requests);
    } catch (error) {
        console.error('Failed to fetch sent friend requests:', error);
        return res.status(500).send({
            message: 'Error fetching sent friend requests',
            error: error.message
        });
    }
};

const acceptFriendRequest = async (req, res) => {
    try {
        const requestId = decodeURIComponent(req.params.requestId);
        const response = await friendRequestService.acceptFriendRequest(requestId, req.body);
        if (response && typeof response.statusCode === 'number') {
            return res.status(response.statusCode).send(response.data);
        }
        return res.status(200).send(response);
    } catch (error) {
        console.error('Failed to accept friend request:', error);
        return res.status(500).send({
            message: 'Error accepting friend request',
            error: error.message
        });
    }
};

const deleteFriendRequest = async (req, res) => {
    try {
        const requestId = decodeURIComponent(req.params.requestId);
        const response = await friendRequestService.deleteFriendRequest(requestId);
        if (response && typeof response.statusCode === 'number') {
            return res.status(response.statusCode).send(response.data);
        }
        return res.status(200).send(response);
    } catch (error) {
        console.error('Failed to delete friend request:', error);
        return res.status(500).send({
            message: 'Error deleting friend request',
            error: error.message
        });
    }
};

export const friendRequestController = {
    sendFriendRequest,
    getFriendRequests,
    getSentFriendRequests,
    acceptFriendRequest,
    deleteFriendRequest
};