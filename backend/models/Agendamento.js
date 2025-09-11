const mongoose = require('mongoose');

const AgendamentoSchema = new mongoose.Schema({
  paciente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  data: { type: Date, required: true },
  endereco: {
    cep: String,
    logradouro: String,
    bairro: String,
    localidade: String,
    uf: String
  },
  previsaoChuva: Boolean
}, {
  timestamps: true
});

module.exports = mongoose.model('Agendamento', AgendamentoSchema);
