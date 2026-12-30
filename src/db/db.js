import "dotenv/config";
import { MongoClient, ServerApiVersion } from 'mongodb';


const uri = process.env.MONGODB_URL

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

const db = client.db("mupiChat");

export const usercollection = db.collection("users");
export const allGroupCollection = db.collection("allGroups");
export const conversationCollection = db.collection("conversations");
export const userRequiestCollection = db.collection("userRequiests");
export const friendRequestCollection = db.collection("friendRequests");


const InitDb = async () => {
    try {
        await client.connect();
        console.log("Successfully connected to MongoDB!");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

export default InitDb;