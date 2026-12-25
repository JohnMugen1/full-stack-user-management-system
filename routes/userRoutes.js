import express from "express";
import * as userController from '../controllers/userController.js';

// create a router
const router = express.Router();

// define user routes
// create a new user
router.post('/createUser', userController.createUser);
// get all the users
router.get('/', userController.getAllUsers);
// update a user
router.put('/:id', userController.updateUser);
// delete a user
router.delete('/:id', userController.deleteUser);

// export router
export default router;