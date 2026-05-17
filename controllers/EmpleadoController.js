var mongoose = require('mongoose');
var Empleado = require("../models/Empleado.js");

var empleadoController = {};

empleadoController.list = function (req, res) {
    Empleado.find().exec()
        .then(empleados => {
            res.render('empleado/index', { empleados: empleados, titulo: 'INDEX' });
        })
        .catch(err => {
            console.error(err);
        });
};

empleadoController.show = function (req, res) {
    Empleado.findOne({ _id: req.params.id }).exec().then(empleado => {
        res.render('empleado/show', { empleado: empleado });
    })
};

empleadoController.create = function (req, res) {
    res.render('empleado/create');
};

empleadoController.save = function (req, res) {
    var empleado = new Empleado(req.body);

    empleado.save().then(empleado => {
        console.log("Successfully created empleado.");
        res.redirect("/empleados");
    });
};

empleadoController.edit = function (req, res) {
    Empleado.findOne({ _id: req.params.id }).exec().then(empleado => {
        res.render("empleado/edit", { empleado: empleado });
    });
};

empleadoController.update = function (req, res) {
    Empleado.findByIdAndUpdate(req.params.id, {
        $set: {
            nombres: req.body.nombres,
            apellidos: req.body.apellidos,
            edad: req.body.edad,
            cargo: req.body.cargo,
            sueldo: req.body.sueldo,
            correo: req.body.correo
        }
    })
    .exec()
    .then(empleado => {

        console.log('Empleado actualizado:', empleado);
        res.redirect('/empleados/show/' + empleado._id);
    })
    .catch(error => {
        console.error('Error al actualizar el empleado:', error);
    });
};

empleadoController.delete = function (req, res) {

    Empleado.deleteOne({ _id: req.params.id }).then(() => {
        res.redirect("/empleados");
    });
};

module.exports = empleadoController;