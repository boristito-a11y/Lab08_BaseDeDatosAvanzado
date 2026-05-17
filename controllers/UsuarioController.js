var mongoose = require('mongoose');
var Usuario = require("../models/Usuario.js");

var usuarioController = {};

usuarioController.list = function (req, res) {
    Usuario.find().exec()
        .then(usuarios => {
            res.render('../views/usuario/index', { usuarios: usuarios, titulo: 'INDEX' });
        })
        .catch(err => {
            console.error(err);
        });
};

usuarioController.show = function (req, res) {
    Usuario.findOne({ _id: req.params.id }).exec().then(usuario => {
        res.render('../views/usuario/show', { usuario: usuario });
    })
};

usuarioController.create = function (req, res) {
    res.render('../views/usuario/create');
};

usuarioController.save = function (req, res) {
    var usuario = new Usuario(req.body);

    usuario.save().then(usuario => {
        console.log("Successfully created a usuario. :)");
        res.redirect("/usuarios");
    });
};

usuarioController.edit = function (req, res) {
    Usuario.findOne({ _id: req.params.id }).exec().then(usuario => {
        res.render("../views/usuario/edit", { usuario: usuario });
    });
};

usuarioController.update = function (req, res) {
    Usuario.findByIdAndUpdate(req.params.id, {
        $set: {
            nombre: req.body.nombre,
            apellido: req.body.apellido,
            email: req.body.email,
            estado: req.body.estado
        }
    })
        .exec()
        .then(usuario => {
            
            console.log('Usuario actualizado:', usuario);
            res.redirect('/usuarios/show/' + usuario._id);
    })
    .catch(error => {
        console.error('Error al actualizar el usuario:', error);
    });

    Usuario.findByIdAndUpdate(req.params.id, {
        $set: {
            nombre: req.body.nombre,
            apellido: req.body.apellido,
            email: req.body.email,
            estado: req.body.estado
        }
    }, { new: true },
        function (err, usuario) {
            if (err) {
                console.log('Error: ', err);
                res.render('../views/usuario/edit', { usuario: req.body });
            }
            console.log(usuario);
            res.redirect('/usuarios/show/' + usuario._id);
        });
};

usuarioController.delete = function (req, res) {

    Usuario.deleteOne({ _id: req.params.id }).then(() => {
        res.redirect("/usuarios");
    });
};

module.exports = usuarioController;