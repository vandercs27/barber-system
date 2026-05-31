const User = require("../models/userModel")

function checkAdmin(req, res, next){

   console.log(req.session.user)

   if(!req.session.user){
      return res.redirect("/")
   }

   if(!req.session.user.isAdmin){
      return res.send("acesso negado")
   }

   

   next()
}

module.exports = checkAdmin