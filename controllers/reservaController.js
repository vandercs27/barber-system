const router = require("../routes/reservaRoutes")
const Reserva = require("../models/reservaModel")



// criar reserva
async function criarReserva (req, res) {
     try{
        const { nome, date } = req.body
       
        if(!nome){
           return res.status(404).json({message: "nome é necessário."})
        }

        if(!date){
            return res.status(404).json({message: "data e hora são necessários."})
        }

        const dataFormatada = new Date(date)

        const reservaExistente = await Reserva.findOne({nome, date: dataFormatada})

        if(reservaExistente){
            return res.status(400).json({message: "reserva ja existe"})
        }

        await Reserva.create({nome, date: dataFormatada, user: req.session.user.id })

        let reservas

if(req.session.isAdmin){

    reservas = await Reserva.find()
        .sort({ date: 1 })
        .lean()

} else {

    reservas = await Reserva.find({
        user: req.session.user.id
    })
    .sort({ date: 1 })
    .lean()

}

       


        const reservasFormatadas = reservas.map(reserva => {
            return {
                ... reserva,
                date: new Date(reserva.date).toLocaleString("pt-br", {
                    dateStyle: "short",
                    timeStyle: "short"
                })
            }
        })
        return res.render("home", {reservas: reservasFormatadas} )
     }catch(error){
        console.log("não foi possível criar a reserva", error)
        return res.status(500).json({message: "não foi possível criar a reserva"})
     }

}

// exibir as reservas na home
async function getHome (req, res) {
   try{
      let reservas
      
      // admin
      if(req.session.user.isAdmin === true){
        console.log("admin")
        reservas = await Reserva.find().sort({ date: 1 }).lean()
      }else{
        // usuario comum
        console.log("USUARIO COMUM")
         reservas = await Reserva.find({
            user: req.session.user.id
         })
         .sort({ date: 1 })
         .lean()
      }
     
     

         const reservasFormatadas = reservas.map(reserva => {
            return {
                ... reserva,
                date: new Date(reserva.date).toLocaleString("pt-br", {
                    dateStyle: "short",
                    timeStyle: "short"
                })
            }
        })

     return res.render("home", {reservas: reservasFormatadas})
      
   }catch(error){
    return res.status(500).json({message: "erro ao exibir conteúdo."})
   }
}

// deletar reservas
async function deletarReserva( req, res ) {
    try{
       const {id} = req.params
       const reserva = await Reserva.findByIdAndDelete(id)
       if(!reserva){
          return res.status(400).json({message: "reserva não encontrada."})
       }

       return res.redirect("/home")
    }catch(error){
        console.log("erro ao deletar reserva. ", error)
        return res.status(500).json({message: "erro ao deletar reserva."})
    }
}

// get editar reserva
async function getEditarReserva( req, res ) {
    try{
       const  { id } = req.params
       const reserva = await Reserva.findById(id)
       if(!reserva){
        return res.status(400).json({message: "reserva nao encontrada."})
       }

       const reservaObj = reserva.toObject()
       reservaObj.dateFormatted = reserva.date
       ? reserva.date.toISOString().split("T")[0]
       : ""

       return res.render("editarReserva", { reserva: reservaObj })
       
    }catch(error){
        console.log("erro ao buscar edicao.", error)
        res.status(400).json({message: "erro ao buscar rota de edicao."})
    }
}

// editar reserva
async function editarReserva (req, res){
    try{
        const { id } = req.params

        if(!id){
            return res.status(400).json({message: "id nao recebido"})
        }

        const { nome, date } = req.body || {}
       const updateReserva = {
        nome, 
        date
       }

       const reservaAtualizada = await Reserva.findByIdAndUpdate(
        id,
        updateReserva,
        {returnDocument: "after"}
       )

       if(!reservaAtualizada){
        return res.status(400).json({message: "reserva nao encontrada."})
       }
        console.log("reserva atualizada com sucesso.")
        return res.status(201).redirect("/home")
    }catch(error){
        console.log("erro ao atualizar reserva.", error)
        return res.status(500).json({message: "erro ao atualizar reserva."})
    }
}

module.exports = { 
   
    criarReserva, 
    getHome, 
    deletarReserva,
    editarReserva, 
    getEditarReserva
    }