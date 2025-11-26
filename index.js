//importamos el modulo express
import express from 'express';
import router from './routers/index.js';
import * as path from "node:path";
import db from "./config/db.js";



//creamos la instancia
const app = express();

app.use(express.urlencoded({extended: true}));

//conectar a la base de datos
db.authenticate()
    .then((user) => console.log('conectado a la bbdd') )
        .catch((err) => console.log(err));

//definimos el puerto en el que el servidor va a escuchar
const port = process.env.PORT || 3000;

app.set('view engine', 'pug');

//para definir el año usamos un middleware global
app.use((req,res,next)=>{
    const year= new Date().getFullYear();
    res.locals.year = year;
    res.locals.nombreP = 'Agencia de viajes';
    next();
});

//definimos la carpeta publica
app.use(express.static('public'));

//agregamos router
app.use('/', router);


app.listen(port, () => {
    console.log(`Listening on port ${port}`);
})

