const Agendamento = require('../models/Agendamento');
const axios = require('axios');

exports.criarAgendamento = async (req, res) => {
  const { data, cep } = req.body;
  const pacienteId = req.usuario.id; 

  try {
    const jaExiste = await Agendamento.findOne({ data });
    if (jaExiste) {
      return res.status(400).json({ error: 'Horário indisponível' });
    }


    const respostaCEP = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
    const endereco = respostaCEP.data;

    const dataConsulta = new Date(data);
    const dia = Math.floor(dataConsulta.getTime() / 1000); 
    const cidade = endereco.localidade || 'São Paulo';

    const respostaClima = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${cidade}&appid=e39048b3cc3c05ec67d2526b7d283490`
    );

    const previsaoList = respostaClima.data.list;
    const previsaoChuva = previsaoList.some(item =>
      item.dt_txt.includes(dataConsulta.toISOString().split('T')[0]) &&
      item.weather.some(w => w.main.toLowerCase().includes('rain'))
    );

    const novoAgendamento = await Agendamento.create({
      paciente: pacienteId,
      data,
      endereco,
      previsaoChuva
    });

    res.status(201).json(novoAgendamento);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao agendar consulta', detalhes: err.message });
  }
};

exports.listarAgendamentos = async (req, res) => {
  try {
    const agendamentos = await Agendamento.find().populate('paciente', 'nome email');
    res.json(agendamentos);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar agendamentos' });
  }
};
