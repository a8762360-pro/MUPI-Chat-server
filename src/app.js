import express from 'express';
import cors from 'cors';
import admin from 'firebase-admin';
import dotenv from 'dotenv';
import serviceAccount from "../admin.json" with { type: "json" };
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
})); app.use(express.json());
app.use(express.urlencoded({ extended: true }));


if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
    });
}



app.use('/users', usersRouter);
app.use('/allGroups', createGroupRouter);
app.use('/conversations', conversasionRoutes);
app.use('/userRequiest', userRequestRouter);
app.use('/friendRequest', friendRequestRouter);

// Routes
app.get("/", (req, res) => {
    res.json({
        "mupi circle server is run": true,
    });
});

export default app;