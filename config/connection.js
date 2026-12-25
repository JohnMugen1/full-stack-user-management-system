// import sequelize library
import Sequelize from 'sequelize';
// import database configuration from config.json
import config from './config.json' with {type: 'json'};

const sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    {
        host: config.host,
        dialect: config.dialect,
        // diable timestamps by default for all models
        // define: { timestamps: false }
    }
);
//  export the Sequelize instance for use by other models
export default sequelize;