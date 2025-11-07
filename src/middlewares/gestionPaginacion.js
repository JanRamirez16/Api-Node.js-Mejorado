import ErrorBase from '../errors/ErrorBase.js';

async function paginacion(req, res, next){
    try{
        let { limite = 10, pagina = 1, orden = '_id:1'} = req.query;

        limite = parseInt(limite);
        pagina = parseInt(pagina);

        /*separa el string y devuelve un arreglo, donde campoOrden es el campo que queremos ordenar
            y modoOrdenva ha hacer 1 o -1*/
        let [ campoOrden, modoOrden ]  = orden.split(':');
        modoOrden = parseInt(modoOrden);
        const resultado = req.resultado;

        if(resultado && (limite > 0 && pagina > 0) && (modoOrden === 1 || modoOrden === -1)){
                
            /* embedding, tambien se puede usar reference. Se usa dentro de find los "{}" para que
                traiga todos los libros.
                Con skip y limit hacemos paginacion que es traer solo una parte de todo los documentos.
                Donde limite es cuantos libroS mostraremos por pagina y pagina es el segemento que queremos
                mostrar, por ejemplo si tengo 8 libros y el limite es 4 esto quiere decir que se mostrara
                4 libros por pagina y seran 2 paginas por que para  cada pagina se le asigna 4 libros
                mostrando los 8 libros.
                Ahora que hace skip: lo que le decimos es “Sáltate los primeros n documentos y 
                empieza a mostrar a partir de ahí", con limit le decimos “Solo tráeme n documentos 
                de la consulta.”   */
            const docResultados = await resultado.find()
                .sort({[campoOrden]: modoOrden})//1 ascendente, -1 escendente
                .skip((limite * (pagina - 1)))
                .limit(limite);

            res.status(200).json(docResultados);

            /*ESTO CON THEN Y CATCH
                libroModel.find((error, listaLibros) => {
                    res.status(200).json(listaLibros);
                }); */
        }else{
            next(new ErrorBase('Parametros no validos para la consulta', 400));
        }
    }catch(error){
        /*Cuando el middleware lanza un error y hace next(error), Express salta todos los demás 
            middlewares normales y va directo al middleware de errores, que tiene 4 parámetros."*/
        next(error); /*Pasa el error al siguiente middleware que es gestionErrores.js*/
    }
}

export default paginacion;