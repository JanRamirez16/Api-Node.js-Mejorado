import Error404 from '../errors/Error404.js';

/*No lleva error porque es una gestión de una ruta. Recuerda: estamos implementando 
la gestión de una ruta cuando ninguna de las rutas coincidió. */
function gestion404(req, res, next){
    /*Se llama al middleware de errores por que le pasamos un argumento que sera error en el
    middleware de errores */
    next(new Error404());
}

export default gestion404;