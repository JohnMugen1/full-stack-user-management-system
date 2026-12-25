import { DataTypes } from 'sequelize';
import sequelize from '../config/connection.js';

const User = sequelize.define('User', {
    // define id attribute
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // define the 'name' attribute
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    // define the email attribute
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    // define the age attribute
    age: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    // define the city attribute
    city: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'users'
});

// export the user model
export default User;