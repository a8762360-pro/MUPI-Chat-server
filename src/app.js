import express from 'express';
import cors from 'cors';
import admin from 'firebase-admin';
import dotenv from 'dotenv';
import { createRequire } from 'module';
import usersRouter from './modules/users/user.route.js';
import createGroupRouter from './modules/group/group.route.js';
import conversasionRoutes from './modules/conversation/conversation.route.js';
import userRequestRouter from './modules/user_request/userReq.route.js';
import friendRequestRouter from './modules/friend_request/friendReq.route.js';


dotenv.config();

const require = createRequire(import.meta.url);
const app = express();

// Firebase Admin setup (env first, local admin.json fallback)
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
    ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
    : require('../admin.json');


if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
    });
}

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('running MupiCircle server');
});


app.use('/users', usersRouter);
app.use('/allGroups', createGroupRouter);
app.use('/conversations', conversasionRoutes);
app.use('/userRequiest', userRequestRouter);
app.use('/friendRequest', friendRequestRouter);


export default app;