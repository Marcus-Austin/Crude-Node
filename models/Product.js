const db = require("./db"); // Import the database connection

// Define the Product model for creating products table
const Product = db.sequelize.define("products",{
    name:{
        type: db.Sequelize.STRING,
        allowNull: false
    },
    price:{
        type: db.Sequelize.DOUBLE,
        allowNull: false
    },
    description:{
        type: db.Sequelize.TEXT,
        allowNull: false
    }
    
});



Product.sync({force: false}); // false for no duplicate tables

module.exports = Product;