const express = require('express');
const verifyFirebaseToken = require('../src/Middleeare/verifyFirebaseToken');
const router = express.Router();
const bcrypt = require('bcrypt');
const userRequest = require('./userRequiest');

module.exports = (userscollection) => {

    // 1. POST /users 
    router.post('/', verifyFirebaseToken, async (req, res) => {
        try {
            const userFullData = req.body;

            if (userFullData.password) {
                const hashedPassword = await bcrypt.hash(userFullData.password, 10);
                userFullData.password = hashedPassword;
            }
            console.log(userFullData)

            const result = await userscollection.insertOne(userFullData);
            res.status(201).send(result);
        } catch (error) {
            console.error("Error creating user:", error);
            res.status(500).send({ message: "Failed to create user", error: error.message });
        }
    });

    // 2. get users 
    router.get('/', verifyFirebaseToken, async (req, res) => {
        try {
            const result = await userscollection
                .find({}, {
                    projection: {
                        name: 1,
                        email: 1,
                        imageName: 1,
                        idCard: 1,
                        role: 1
                    }
                })
                .toArray()
                ; res.status(200).send(result);
        } catch (error) {
            res.status(500).send({ message: "Failed to fetch users", error: error.message });
        }
    });


    router.get("/role/:id", verifyFirebaseToken, async (req, res) => {
        try {
            const { uid } = req.params;

            const userDoc = await userscollection.findOne({ _id: uid });

            if (!userDoc) {
                return res.status(404).send({ message: "User not found" });
            }

            res.status(200).send(userDoc);
        } catch (error) {
            console.error("Error fetching user by uid:", error);
            res.status(500).send({
                success: false,
                message: "Failed to fetch user",
            });
        }
});

    router.get('/:email', async (req, res) => {
        try {
            const email = req.params.email;
            console.log(email)
            const result = await userscollection.findOne({ email: email });

            if (!result) {
                return res.status(404).send({ message: "User not found" });
            }
            res.status(200).send(result);
        } catch (error) {
            res.status(500).send({ message: "Error fetching user profile", error: error.message });
        }
    });


    // get user from idcard idCard
    router.get('/friend/:idCard', verifyFirebaseToken, async (req, res) => {
        try {
            const idCard = req.params.idCard;
            console.log(idCard)
            const result = await userscollection.findOne({ idCard: idCard });

            if (!result) {
                return res.status(404).send({ message: "User not found" });
            }
            res.status(200).send(result);
            // console.log("get friend data")
        } catch (error) {
            res.status(500).send({ message: "Error fetching user profile", error: error.message });
        }
    });


    return router;
};

