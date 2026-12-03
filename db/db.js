const { MongoClient } = require('mongodb');
require('dotenv').config();

const createUsersRouter = require('../routes/users');
const createGroupRouter = require('../routes/allGroup');
const createConversationRouter = require('../routes/conversations');
const createUserReuiestRouter = require('../routes/userRequiest')
const friendRequestRouter = require('../routes/friendRequest')

const uri = `mongodb://mupichat:ISYpBhcIZosmkiCD@ac-tnfghrx-shard-00-00.i4vs1nh.mongodb.net:27017,ac-tnfghrx-shard-00-01.i4vs1nh.mongodb.net:27017,ac-tnfghrx-shard-00-02.i4vs1nh.mongodb.net:27017/?ssl=true&replicaSet=atlas-pgcyip-shard-0&authSource=admin&appName=Cluster0
`;
const client = new MongoClient(uri);

async function connectToMongoDB(app) {
    try {
        await client.connect();
        const db = client.db("mupiChat");

        const usercollection = db.collection("users");
        const allGroupCollection = db.collection("allGroups");
        const conversationCollection = db.collection("conversations");
        const userRequiestCollection = db.collection("userRequiests");
        const friendRequestCollection = db.collection("friendRequests");


        app.use("/users", createUsersRouter(usercollection));
        app.use("/allGroups", createGroupRouter(allGroupCollection));
        app.use("/conversations", createConversationRouter(conversationCollection,friendRequestCollection));
        app.use("/userRequiest", createUserReuiestRouter(userRequiestCollection,usercollection));
        app.use("/friendRequest", friendRequestRouter(friendRequestCollection, conversationCollection))


        console.log("mongodb connected successfully");
        return client;
    } catch (err) {
        console.error("Failed to connect to MongoDB:", err);
    }
}


module.exports = { connectToMongoDB };