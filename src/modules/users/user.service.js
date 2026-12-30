import bcrypt from 'bcrypt';
import { ObjectId } from 'mongodb';
import { usercollection } from '../../db/db.js';

const createUser = async (userFullData) => {
  const payload = { ...userFullData };

  if (payload.password) {
    payload.password = await bcrypt.hash(payload.password, 10);
  }

  return usercollection.insertOne(payload);
};

const getUsers = async () => {
  return usercollection
    .find(
      {},
      {
        projection: {
          name: 1,
          email: 1,
          imageName: 1,
          idCard: 1,
          role: 1,
        },
      }
    )
    .toArray();
};

const getUserById = async (id) => {
  const query = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { _id: id };
  return usercollection.findOne(query);
};

const getUserByEmail = async (email) => {
  return usercollection.findOne({ email });
};

const getUserByIdCard = async (idCard) => {
  return usercollection.findOne({ idCard });
};

export const userService = {
  createUser,
  getUsers,
  getUserById,
  getUserByEmail,
  getUserByIdCard,
};