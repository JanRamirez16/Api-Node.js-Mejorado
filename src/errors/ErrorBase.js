//Debe extenderse Error para que los errore se comporten como errores nativos de JS
class ErrorBase extends Error{
    constructor(message = '', status = 500){
        super();
        if(message == ''){
            message = 'Error interno del servidor'; 
        }
        this.message = message;
        this.status = status;
    }

    enviarRespuesta(res){
        /*cuando accedemos a this.status y this.message en este metodo, lee los valores de la 
        instancia que hayamos creado en gestion Errores por ejemplo en el primer if se instancia 
        ErrorRequisicion, entonces se incia this.status y this.message y esos dos son los que se 
        leen dentro de este metodo, es decir, LO QUE HACEMOS ES SOBREESCRBIR POR QUE EN REALIDAD
        LLAMAMOS PRIMERO A ERROR BASE Y LEEMOS SUS THIS Y DESPUES LEEMOS LOS THIS DE LAS OTRAS CLASES Y 
        LOS SOBREESCRIBIMOS */
        res.status(this.status).json({
            error: this.message,
            status: this.status,
        });
        
    }
}

export default ErrorBase;