import User from '../models/user.js';
import { ValidationError, UniqueConstraintError} from 'sequelize';


// FUNCTION TO CREATE A NEW USER
export const createUser = async (req, res) => {
    try {
        // Extract user data from request data
        const {name, email, age, city} = req.body;
        // create a new user in the database
        const newUser = await User.create({name, email, age, city});
        // respond with newly created user
        res.status(201).json(newUser);
    } catch (error) {
        console.error("Error creating new user:", error);
        // unique column violated
        if (error instanceof UniqueConstraintError) {
            return res.status(409).json({error: 'Email already exists'});
        }
        // model rule failed
        if (error instanceof ValidationError) {
            return res.status(400).json({error: error.errors.map(e => e.message)});
        }
        
        res.status(500).json({error: "Internal Server Error"});
    }
}

// CONTROLLER FUNCTION TO RETRIEVE ALL USERS FROM THE DATABASE
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();

        // respond with the fetched users and 200
        res.status(200).json(users);
    } catch (error) {
        console.error("Error retrieving users", error);
        res.status(500).json({error: "Internal server error"});
    }    
};

// Controller Function to Update users
export const updateUser = async (req, res) => {
    try {
        // Extract id from the request params
        const {id} = req.params;
        // extract updated data from request body
        const {name, email, age, city} = req.body;
        // find the user via the id
        const user = await User.findByPk(id);
        // no user found
        if (!user) {
            return res.status(404).json({error: "No user found"});
        };

        // update the database
        await user.update({name, email, age, city});

        // respond with status 200
        res.status(200).json(user);
    } catch (error) {
        console.error("Error updating user:", error);

        // Unique contraint violated
        if (error instanceof UniqueConstraintError) {
            return res.status(409).json({error: "Email already exists"});
        }

        // model validation
        if (error instanceof ValidationError) {
            return res.status(400).json({error: error.errors.map(e => e.message)});
        }
        res.status(500).json({error: "Internal server error"});
    }
};

// Controller functio to delete a user
export const deleteUser = async (req, res) => {
    try {
            // extract id from the request params
        const {id} = req.params;
        // find user from the database
        const user = await User.findByPk(id);

        // no user found
        if (!user) {
            return res.status(404).json({error: "No user found"});
        }
        // delete user from the database
        await user.destroy();

        // respond with 200 ok status
         res.status(200).json({message: "User deleted successfully"}); 
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({error: "Internal server error"});
  }
}