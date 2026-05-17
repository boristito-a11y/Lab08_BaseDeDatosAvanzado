var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var EmpleadoSchema = new Schema({
    nombres: {type: String, required: true, max: 30},
    apellidos: {type: String, required: true, max: 30},
    edad: {type: Number, required: true},
    cargo: {type: String, required: true, max: 30},
    sueldo: {type: Number, required: true},
    correo: {type: String, required: true},
    created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Empleado', EmpleadoSchema);