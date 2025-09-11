const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
  nome: String,
  email: { type: String, unique: true },
  senha: String,
  tipo: { type: String, enum: ['paciente', 'secretario'], default: 'paciente' }
});

module.exports = mongoose.model('Usuario', UsuarioSchema);
