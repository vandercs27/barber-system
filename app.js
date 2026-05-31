const express = require("express")
const exphbs = require("express-handlebars")
const app = express()
const port = 3000
const router = require("./routes/reservaRoutes")
const connectDb = require("./db/conn")
const session = require("express-session")
const MongoStore = require("connect-mongo").default
                   require('dotenv').config()

// midwares
app.use(express.static('public'))
app.engine("handlebars", exphbs.engine())
app.set("view engine", "handlebars")
app.use(express.urlencoded({extended: true}))
app.use(express.json())

connectDb()

app.use(
    session({
        secret: "meu segredo",
        resave: false,
        saveUninitialized: false,

        store: MongoStore.create({
            mongoUrl: process.env.MONGO_URI
        }),

        cookie: {
            maxAge: 1000 * 60 * 60 * 24
        }
    })
    
)

app.use((req, res, next)=> {
     console.log(req.session.user)
    res.locals.user = req.session.user || null 
    next()
})


app.use("/", router)

app.listen(port, () => {
    console.log("the server is running on port ", port)
})