import { ObjectId } from "mongodb";
import admin from "firebase-admin";
import bcrypt from "bcrypt";
import {
    userRequiestCollection,
    usercollection
} from "../../db/db.js";

const formatTimestamp = () =>
    new Date().toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
    });

const createUserRequest = async (userData) => {
    const { email } = userData;

    const existingUser = await usercollection.findOne({ email });
    if (existingUser) {
        return {
            statusCode: 409,
            data: {
                success: false,
                message: "এই email দিয়ে ইতিমধ্যে account আছে।",
            },
        };
    }

    const existingRequest = await userRequiestCollection.findOne({ email });
    if (existingRequest) {
        return {
            statusCode: 409,
            data: {
                success: false,
                message: "এই email-এর request ইতিমধ্যে pending আছে।",
            },
        };
    }

    const newRequest = {
        ...userData,
        status: "pending",
        createdAt: formatTimestamp(),
    };

    const result = await userRequiestCollection.insertOne(newRequest);

    return {
        statusCode: 201,
        data: result,
    };
};

const getAllUserRequests = async () => {
    return await userRequiestCollection.find().toArray();
};

const approveUserRequest = async (id) => {
    if (!ObjectId.isValid(id)) {
        return {
            statusCode: 400,
            data: {
                success: false,
                message: "Invalid request ID",
            },
        };
    }

    const query = { _id: new ObjectId(id) };
    const userReq = await userRequiestCollection.findOne(query);

    if (!userReq) {
        return {
            statusCode: 404,
            data: {
                success: false,
                message: "User request not found",
            },
        };
    }

    const {
        name,
        email,
        password,
        role,
        idCard,
        imageName,
        department,
        semester,
    } = userReq;

    let firebaseUser;
    try {
        firebaseUser = await admin.auth().createUser({
            email,
            password,
            displayName: name,
            photoURL: imageName || undefined,
        });
    } catch (authError) {
        if (authError.code === "auth/email-already-exists") {
            firebaseUser = await admin.auth().getUserByEmail(email);
        } else {
            throw authError;
        }
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = {
        uid: firebaseUser.uid,
        name,
        email,
        password: hashPassword,
        role: role || "student",
        idCard,
        imageName: imageName || "",
        department,
        semester: role === "student" ? semester || "" : "",
        firebaseUid: firebaseUser.uid,
        status: "approved",
        createdAt: formatTimestamp(),
    };

    await usercollection.insertOne(newUser);
    await userRequiestCollection.deleteOne(query);

    const { password: _, ...safeUser } = newUser;

    return {
        statusCode: 201,
        data: {
            success: true,
            message: "User created in Firebase and approved successfully!",
            uid: firebaseUser.uid,
            data: safeUser,
        },
    };
};

const rejectUserRequest = async (id) => {
    if (!ObjectId.isValid(id)) {
        return {
            statusCode: 400,
            data: {
                success: false,
                message: "Invalid request ID",
            },
        };
    }

    const query = { _id: new ObjectId(id) };
    const result = await userRequiestCollection.deleteOne(query);

    if (result.deletedCount === 0) {
        return {
            statusCode: 404,
            data: {
                success: false,
                message: "Request not found",
            },
        };
    }

    return {
        statusCode: 200,
        data: result,
    };
};

export const userRequestService = {
    createUserRequest,
    getAllUserRequests,
    approveUserRequest,
    rejectUserRequest,
};