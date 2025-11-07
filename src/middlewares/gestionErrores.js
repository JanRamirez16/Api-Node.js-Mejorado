import mongoose from 'mongoose';
import ErrorBase from '../errors/ErrorBase.js';
import ErrorRequisicion from '../errors/ErrorRequisicion.js';
import ErrorValidacion from '../errors/ErrorValidacion.js';
import Error404 from '../errors/Error404.js';
/*este middlewere es de errores por que tiene 4 parametros, es diferente a los demas middlewere */

// eslint-disable-next-line no-unused-vars
function gestionErrores(error, req, res, next){
    console.log(error);
    /*el error proviene de moongose, este error que estamos validando es cuando el id no tiene el formato correcto
    Ese formato es el hexadecimal compuesta de 24 letras del "0" al "9" y de la "a" a la "f".
    instanceof: Es un operador de JavaScript que comprueba si un objeto es instancia de una clase.
    Con instanceof verificamos que error es una instancia de este tipo mongoose.Error.CastError etc */

    if(error instanceof mongoose.Error.CastError){
        /*con error.value le mandamos el id que pasamos en la url ya que error lo contiene,
        aqui hacemos una instancia de ErrorRequisicion y le mandamos error.value.
        Si llamas a un método inmediatamente y no guardas la referencia, la instancia solo vive 
        mientras se ejecuta ese método.
        Perfecto para casos de “crear y usar una sola vez”, como new ErrorRequisicion(...).enviarRespuesta(...).
        Esto pasa por que no lo guardamos en una varibale
        
        Otra cosa .enviarRespuesta no se encuentra en ErrorRequisicion si no se encuntra en su padre
        ErrorBase, es ahi donde en verdad se ejecuta el metodo*/;
        new ErrorRequisicion(error.value).enviarRespuesta(res);

        /*Este eror es para validar si los datos que son requeridos no esten vacios, si estan vacios
        se manda el siguiente error*/
    }else if(error instanceof mongoose.Error.ValidationError){ 
        
        /*Object.values(error.errors), Convierte los valores no las llaves del objeto error.errors en un array.
        Despues con map recorre cada iteracion para traer el mensaje de cada uno y con join le quita el formato de arreglo y
        lo transforma en un texto separandolo por un ";"*/
        const messageError = Object.values(error.errors).map((e) => e.message).join('; ');

        /*Le enviamos el texto y ejecutamos el metodo para responderle al cliente, le pasamos res */
        new ErrorValidacion(messageError).enviarRespuesta(res);

        //res.status(400).json({error:`Error: Faltan datos requeridos: ${messageError}`});
    
    /*Este no es un error de moongose, es nuestra y la creamos en gestion404*/    
    }if(error instanceof Error404){

        new Error404().enviarRespuesta(res);
    }else{
        
        new ErrorBase(error.message, error.status).enviarRespuesta(res);
    }
};

export default gestionErrores;