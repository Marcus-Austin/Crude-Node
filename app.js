// Create a simple Express server that responds to different routes
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const Products = require("./models/Product");

//Body Parser configuration
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

// Define routes
//create product (post)
app.post("/register",function(req,res){
    Products.create({
        name: req.body.name,
        price: req.body.price,
        description: req.body.description   
    }).then(function(){
        res.send("Product created successfully!");
    }).catch(function(erro){
        res.send("Error creating product: " + erro);
    });
});

//read products (get all products)
app.get("/",function(req,res){
 Products.findAll().then(function(Products){
    res.send(Products);
 }).catch(function(erro){
    res.send("Error fetching products: " + erro);
 });
});

//read product by name
app.get("/:name",function(req,res){
    Products.findAll({where: {name: req.params.name}}).then(function(Products){
        res.send(Products);  
    }).catch(function(erro){
        res.send("Error fetching product: " + erro);
    });
});

//update product (patch)
app.patch("/update/:id",function(req,res){
 Products.update({
     name: req.body.name,
     price: req.body.price,
     description: req.body.description},
    {where: {id: req.params.id}}).then(function(){
        res.send("Product updated successfully!");
    }).catch(function(erro){
        res.send("Error updating product: " + erro);
    });
});

//delete product (delete)
app.delete("/delete/:id",function(req,res){
 Products.destroy({where: {id: req.params.id}}).then(function(){
        res.send("Product deleted successfully!");
    }).catch(function(erro){
        res.send("Error deleting product: " + erro);
    }); 
});

app.listen(8081,function(){
 console.log("Server started on port 8081");
});

