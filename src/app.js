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

function loadServiceAccount() {
    const rawConfig = process.env.FIREBASE_SERVICE_ACCOUNT;

    if (rawConfig && rawConfig.trim()) {
        const trimmed = rawConfig.trim();
        const jsonText = trimmed.startsWith('{')
            ? trimmed
            : Buffer.from(trimmed, 'base64').toString('utf-8');
        return JSON.parse(jsonText);
    }

    // Local fallback (only when env var is not set)
    try {
        return require('./admin.json');
    } catch {
        return null;
    }
}

const serviceAccount = loadServiceAccount();

if (serviceAccount && !admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
    });
} else if (!serviceAccount) {
    console.warn('FIREBASE_SERVICE_ACCOUNT is not set; Firebase Admin skipped.');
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