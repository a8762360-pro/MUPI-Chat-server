import { Router } from 'express';
import { verifyFirebaseToken } from '../../Middleeare/verifyFirebaseToken.js';
import { friendRequestController } from './friendReq.controller.js';

const friendRequestRouter = Router();

// POST /friendRequest (Send friend request)
friendRequestRouter.post('/', verifyFirebaseToken, friendRequestController.sendFriendRequest);

// GET /friendRequest/:idCard (Incoming / user friend requests)
friendRequestRouter.get('/:idCard', verifyFirebaseToken, friendRequestController.getFriendRequests);

// GET /friendRequest/me/:id (Sent friend requests)
friendRequestRouter.get('/me/:id', verifyFirebaseToken, friendRequestController.getSentFriendRequests);

// PATCH /friendRequest/:requestId/accept (Accept request)
friendRequestRouter.patch('/:requestId/accept', verifyFirebaseToken, friendRequestController.acceptFriendRequest);

// DELETE /friendRequest/:requestId (Reject / cancel request)
friendRequestRouter.delete('/:requestId', verifyFirebaseToken, friendRequestController.deleteFriendRequest);

export default friendRequestRouter;