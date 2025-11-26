import {Viaje} from "../models/Viaje.js";
import {Testimonial} from "../models/Testimoniales.js";

const paginaInicio= async (req, res) => {

    const promiseDB=[];
    promiseDB.push(Viaje.findAll({limit:3}));
    promiseDB.push(Testimonial.findAll({
        limit:3,
        order: [["Id","DESC"]],
    }));

    try{
        const resultado= await Promise.all(promiseDB) ;

        res.render("inicio", {
            pagina: 'Inicio',
            clase: 'home',
            viajes: resultado[0],
            testimonios: resultado[1],
        });
    } catch(err){
        console.error(err);
    }

}

const paginaNosotros= (req, res) => {
    res.render("nosotros", {
        pagina: 'Nosotros',
    });
}

const paginaViajes= async (req, res) => {
    //consultamos la bbdd
    const viajes = await Viaje.findAll();
    res.render("viajes", {
        pagina: 'Viajes disponibles',
        viajes: viajes,
    });
}

const paginaTestimonios= async (req, res) => {

    try{
        const testimonios=await Testimonial.findAll({
            limit: 6,
            order: [["Id","DESC"]],
        });
        res.render("testimonios", {
            pagina: 'Testimonios',
            testimonios: testimonios,
        });
    } catch (error) {
        console.log(error);
    }

}

const paginaDetallesViajes= async (req, res) => {

    const {slug} = req.params;

    try{

        //cojo una sola columna y lo hago con un where donde coincide el slug
        const resultado= await Viaje.findOne({where: {slug: slug}});
        res.render("viaje", {
            pagina: 'Informacion viaje',
            resultado: resultado,
        })
    } catch(error){
        console.log(error);
    }
    /*res.render("viajes", {
       pagina: 'Testimonios',
    });*/
}

const guardarTestimonios= async (req, res) => {

    const {nombre,correoelectronico,mensaje}=req.body;

    const errores= [];

    if(nombre.trim()===''){
        errores.push('El nombre es obligatorio');
    }

    if(correoelectronico.trim()===''){
        errores.push('El correo es obligatorio');
    }

    if(mensaje.trim()===''){
        errores.push('El mensaje es obligatorio');
    }

    //debemos volver a la vista y mostrar los errores
    if(errores.length>0){

        const testimonios= await Testimonial.findAll({
            limit: 6,
            order: [["Id","DESC"]],

        });

        res.render("testimonios", {
            pagina: 'Testimonios',
            errores: errores,
            nombre: nombre,
            correoelectronico: correoelectronico,
            mensaje: mensaje,
            testimonios: testimonios,
        })
    } else {//almacenar en la bbdd
        try{
            await Testimonial.create( { nombre: nombre, correoelectronico: correoelectronico, mensaje: mensaje, });
            res.redirect('/testimonios');
        } catch(error){
            console.log(error);
        }

    }
}

export {paginaInicio,
        paginaViajes,
        paginaTestimonios,
        paginaNosotros,
        paginaDetallesViajes,
        guardarTestimonios,
};

