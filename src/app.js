import express from 'express';
import cors from 'cors';
import admin from 'firebase-admin';
import dotenv from 'dotenv';
import usersRouter from './modules/users/user.route.js';
import createGroupRouter from './modules/group/group.route.js';
import conversasionRoutes from './modules/conversation/conversation.route.js';
import userRequestRouter from './modules/user_request/userReq.route.js';
import friendRequestRouter from './modules/friend_request/friendReq.route.js';

dotenv.config();

const app = express();

app.use(cors({
    origin: true,
    methods: [ "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS" ],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function getServiceAccount() {
    const rawBase64 = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
    if (rawBase64) {
        const decoded = Buffer.from(rawBase64.trim(), 'base64').toString('utf8');
        return JSON.parse(decoded);
    }

    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
        return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    }

    throw new Error('Missing Firebase service account env variable');
}

if (!admin.apps.length) {
    const serviceAccount = getServiceAccount();
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
    });
}

app.use('/users', usersRouter);
app.use('/allGroups', createGroupRouter);
app.use('/conversations', conversasionRoutes);
app.use('/userRequiest', userRequestRouter);
app.use('/friendRequest', friendRequestRouter);

app.get("/", (req, res) => {
    res.json({
        "mupi circle server is run": true,
    });
});


export default app;