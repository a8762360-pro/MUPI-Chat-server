import { userService } from './user.service.js';

const createUser = async (req, res) => {
  try {
    const result = await userService.createUser(req.body);
    res.status(201).send(result);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).send({ message: 'Failed to create user', error: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const result = await userService.getUsers();
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({ message: 'Failed to fetch users', error: error.message });
  }
};

const getUserRoleById = async (req, res) => {
  try {
    const id = decodeURIComponent(req.params.id);
    const userDoc = await userService.getUserById(id);

    if (!userDoc) {
      return res.status(404).send({ message: 'User not found' });
    }

    res.status(200).send(userDoc);
  } catch (error) {
    console.error('Error fetching user by id:', error);
    res.status(500).send({
      success: false,
      message: 'Failed to fetch user',
    });
  }
};

const getUserByEmail = async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email);
    const result = await userService.getUserByEmail(email);

    if (!result) {
      return res.status(404).send({ message: 'User not found' });
    }

    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({ message: 'Error fetching user profile', error: error.message });
  }
};

const getUserByIdCard = async (req, res) => {
  try {
    const idCard = decodeURIComponent(req.params.idCard);
    const result = await userService.getUserByIdCard(idCard);

    if (!result) {
      return res.status(404).send({ message: 'User not found' });
    }

    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({ message: 'Error fetching user profile', error: error.message });
  }
};

export const userController = {
  createUser,
  getUsers,
  getUserRoleById,
  getUserByEmail,
  getUserByIdCard,
};