const mongoose = require("mongoose")

const connectDb = async () => {
    try{
          await mongoose.connect("mongodb://127.0.0.1:27017/reserva_barbearia")
          console.log("conecção com o mongodb realizado com sucesso!!!")
    }catch(error){
        console.log("erro ao conectar ao banco de dados", error)
        
    }
}

module.exports = connectDb