//importamos el modulo express
import express from 'express';
import {paginaInicio, paginaNosotros, paginaTestimonios, paginaViajes,paginaDetallesViajes, guardarTestimonios} from "../controllers/paginaController.js";



//creamos la instancia
const router = express.Router();


router.get('/', paginaInicio);

router.get('/nosotros', paginaNosotros);

router.get('/testimonios', paginaTestimonios);

router.get('/viajes', paginaViajes);

router.get('/viajes/:slug', paginaDetallesViajes);

router.post('/testimonios', guardarTestimonios);

/*router.get('/nosotros', (req, res) => {
    //res.send('nosotros');

    const viajes = 'Viajes a Alemania';
    res.render("nosotros",{viajes

    });
})*/

/*router.get('/contacto', (req, res) => {
    res.send('contacto');
})*/

export default router;