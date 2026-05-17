var mongoose = require('mongoose');
var Producto = require("../models/Producto.js");

var productoController = {};

productoController.list = function (req, res) {
    Producto.find().exec()
        .then(productos => {
            res.render('producto/index', { productos: productos, titulo: 'INDEX' });
        })
        .catch(err => {
            console.error(err);
        });
};

productoController.show = function (req, res) {
    Producto.findOne({ _id: req.params.id }).exec().then(producto => {
        res.render('producto/show', { producto: producto });
    })
};

productoController.create = function (req, res) {
    res.render('producto/create');
};

productoController.save = function (req, res) {
    var producto = new Producto(req.body);

    producto.save().then(producto => {
        console.log("Successfully created producto.");
        res.redirect("/productos");
    });
};

productoController.edit = function (req, res) {
    Producto.findOne({ _id: req.params.id }).exec().then(producto => {
        res.render("producto/edit", { producto: producto });
    });
};

productoController.update = function (req, res) {
    Producto.findByIdAndUpdate(req.params.id, {
        $set: {
            nombre: req.body.nombre,
            precio: req.body.precio,
            stock: req.body.stock,
            categoria: req.body.categoria
        }
    })
    .exec()
    .then(producto => {

        console.log('Producto actualizado:', producto);
        res.redirect('/productos/show/' + producto._id);
    })
    .catch(error => {
        console.error('Error al actualizar el producto:', error);
    });
};

productoController.delete = function (req, res) {

    Producto.deleteOne({ _id: req.params.id }).then(() => {
        res.redirect("/productos");
    });
};

module.exports = productoController;