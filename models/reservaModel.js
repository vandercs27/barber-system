const mongoose = require('mongoose')

const reservaSchema = new mongoose.Schema({
    nome: {
        type: String,
        require: true
    },

   date: {
    type: Date,
    require: true
   },

   user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
   }
})

 const Reserva = mongoose.model("Reserva", reservaSchema)

module.exports = Reserva
