const User = require("../models/userModel")
const bcrypt = require("bcrypt")

// registrar usuario
async function register( req, res ) {
    try{
         const { nome, email, password, confirmPassword} = req.body

         if(password !== confirmPassword){
            return res.send("as senhas nao coincidem")
         }

         
          
         const userExist = await User.findOne({email})

         if(userExist){
            return res.send("usuario ja existe")
         }

        

         const salt = await bcrypt.genSalt(15)

         const passwordHash = await bcrypt.hash(password, salt)

         const user = new User({
            nome, 
            email,
            password: passwordHash
         })

         await user.save()

         res.redirect("/home")


    }catch(error){
        console.log("erro ao registrar usuario.", error)
        return res.status(500).json({message: "erro ao registrar usuario."})
    }
}


// login
async function login (req, res) {
    try{
        const {email, password} = req.body

        const user = await User.findOne({email})
        console.log(user)

        if(!user){
            return res.send("usuario nao encontrado")
        }

        const match = await bcrypt.compare(password, user.password)

        if(!match){
            return res.redirect("/")

        }
         req.session.user = {
            id: user._id,
            nome: user.nome,
            isAdmin: user.isAdmin
         }

        req.session.save(() => {
             console.log("usuario "+ user.id + " logado com sucesso!")
             console.log(res.locals.user)
             return res.redirect("/home")
             
        })
       
       
    }catch(error){
        console.log("erro ao logar", error)
        return res.status(500).json({message: "erro ao logar"})
    }
}



module.exports = {
    register, 
    login
}