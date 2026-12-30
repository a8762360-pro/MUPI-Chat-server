import { userRequestService } from "./userReq.service.js";

const createUserRequest = async (req, res) => {
    try {
        const result = await userRequestService.createUserRequest(req.body);
        res.status(result.statusCode).send(result.data);
    } catch (error) {
        console.error("Error creating user request:", error);
        res.status(500).send({
            success: false,
            message: "User request failed",
        });
    }
};

const getAllUserRequests = async (req, res) => {
    try {
        const result = await userRequestService.getAllUserRequests();
        res.status(200).send(result);
    } catch (error) {
        console.error("Error fetching user requests:", error);
        res.status(500).send({
            success: false,
            message: "Failed to fetch user requests",
        });
    }
};

const approveUserRequest = async (req, res) => {
    try {
        const id = decodeURIComponent(req.params.id);
        const result = await userRequestService.approveUserRequest(id);
        res.status(result.statusCode).send(result.data);
    } catch (error) {
        console.error("Error approving user request:", error);
        res.status(500).send({
            success: false,
            message: "Error processing approval",
            error: error.message,
        });
    }
};

const rejectUserRequest = async (req, res) => {
    try {
        const id = decodeURIComponent(req.params.id);
        const result = await userRequestService.rejectUserRequest(id);
        res.status(result.statusCode).send(result.data);
    } catch (error) {
        console.error("Error rejecting user request:", error);
        res.status(500).send({
            success: false,
            message: "Failed to reject request",
            error: error.message,
        });
    }
};

export const userRequestController = {
    createUserRequest,
    getAllUserRequests,
    approveUserRequest,
    rejectUserRequest,
};