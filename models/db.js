const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "crud_db",
    "postgres",
    "Minhavida222",
    {
        host: "localhost",
        dialect: "postgres"
    }
);

sequelize.authenticate().then((function(){
    console.log("Database connected successfully.");
})).catch(function(erro){
    console.log("Error connecting to the database: " + erro);
});

module.exports = {
    Sequelize: Sequelize,
    sequelize: sequelize
}
