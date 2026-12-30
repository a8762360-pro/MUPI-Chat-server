import { Router } from "express";
import { verifyFirebaseToken } from "../../Middleeare/verifyFirebaseToken.js";
import { createGroupController as groupController } from "./group.controller.js";
import { upload } from "./group.service.js";

const createGroupRouter = Router();

// POST /groups
createGroupRouter.post('/', verifyFirebaseToken, groupController.createGroup);

// GET /groups
createGroupRouter.get('/', verifyFirebaseToken, groupController.getAllGroups);

// GET /groups/user/:email
createGroupRouter.get('/user/:email', verifyFirebaseToken, groupController.getUserGroups);

// GET /groups/:groupId/members
createGroupRouter.get('/:groupId/members', verifyFirebaseToken, groupController.getGroupMembers);

// PATCH /groups/:groupId/bgImage
createGroupRouter.patch('/:groupId/bgImage', verifyFirebaseToken, groupController.updateBgImage);

// GET /groups/:groupId
createGroupRouter.get('/:groupId', verifyFirebaseToken, groupController.getGroupById);

// POST /groups/upload
createGroupRouter.post(
    '/upload',
    verifyFirebaseToken,
    upload.single('file'),
    groupController.uploadFile
);

// POST /groups/:groupId/messages
createGroupRouter.post('/:groupId/messages', verifyFirebaseToken, groupController.addMessage);

// PATCH /groups/:groupId/photo
createGroupRouter.patch('/:groupId/photo', verifyFirebaseToken, groupController.updatePhoto);

// POST /groups/:groupId/members
createGroupRouter.post('/:groupId/members', verifyFirebaseToken, groupController.addMember);

// DELETE /groups/:groupId/members/:email
createGroupRouter.delete('/:groupId/members/:email', verifyFirebaseToken, groupController.removeMember);

export default createGroupRouter;