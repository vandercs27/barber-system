const express = require("express")
const router =express.Router()
const reservaController = require("../controllers/reservaController")
const checkAdmin = require("../midwares/checkAdmin")
const checkAuth = require("../midwares/checkAuth")
const userController = require("../controllers/userController")


router.get("/", (req, res) => {res.render("login")})
router.post("/login", userController.login)
router.get("/logout", (req, res) => {

    req.session.destroy((error) => {

        if(error){
            return res.send("erro ao deslogar")
        }

        res.clearCookie("connect.sid")

        return res.redirect("/")
    })

})
router.get("/register", (req, res) => {res.render("register")})
router.post("/register", userController.register)
router.get("/", (req, res)=>{res.render("hall")})

router.get("/home",checkAuth, reservaController.getHome)
router.get("/criarReserva", checkAuth,  (req, res) => {res.render("criarReserva")})
router.post("/criarReserva", reservaController.criarReserva)
router.post("/deletarReserva/:id", reservaController.deletarReserva)
router.post("/editarReserva/:id", reservaController.editarReserva)
router.get("/editarReserva/:id", reservaController.getEditarReserva)

module.exports = router