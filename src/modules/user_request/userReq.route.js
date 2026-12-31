import express from "express";
import { verifyFirebaseToken } from "../../Middleware/verifyFirebaseToken.js";
import { userRequestController } from "./userReq.controller.js";

const userRequestRouter = express.Router();

// POST /userRequest
userRequestRouter.post("/", userRequestController.createUserRequest);

// GET /userRequest
userRequestRouter.get("/", verifyFirebaseToken, userRequestController.getAllUserRequests);

// POST /userRequest/approve/:id
userRequestRouter.post("/approve/:id", verifyFirebaseToken, userRequestController.approveUserRequest);

// DELETE /userRequest/reject/:id
userRequestRouter.delete("/reject/:id", verifyFirebaseToken, userRequestController.rejectUserRequest);

export default userRequestRouter;