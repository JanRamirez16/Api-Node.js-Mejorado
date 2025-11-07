import Error404 from '../errors/Error404.js';
import { autorModel, libroModel } from '../models/index.js';

class LibroController {
    async listaLibros(req, res, next) {
        try{
            //const listaLibros = await libroModel.find({});
            /*Cuando tenga await es una promesa ejecutada, cuando no tiene await solo sera la query,
            en este caso es sin await ya que devuelve un objeto que tiene configuraciones para que
            mas tarde la usemos y asi poder conectar a una base de datos, en este caso solo
            existe una promesa lista para ejecutarse en el futuro.
            */
            const listaLibros = libroModel.find();
            
            /*Aqui el siguiente middleware sabe que le vamos a pasar por que todos los middlewares 
            reciben el mismo objeto req y res (por referencia). 
            Osea si modificamos algo en res estaran disponibles en el siguiente middleware.
            Agregamos una nueva propiedad al objeto req, pasandole el objeto query con las configuraciones
            ya echas.*/
            req.resultado = listaLibros;

            /*Ejecutamos es el segundo middleware que se encuentra en libroRoutes llamada paginacion */
            next();
        }catch(error){
            /*Cuando el middleware lanza un error y hace next(error), Express salta todos los demás 
            middlewares normales y va directo al middleware de errores, que tiene 4 parámetros."*/
            next(error); /*Pasa el error al siguiente middleware que es gestionErrores.js*/
        }
    }

    async listaLibroPorId(req,res, next){
        const id  = req.params.id;//req.params.id trae el id que se pasa por la url
        try{
            //console.log(req.params.id);
            const libro = await libroModel.findById(id);    
            if(libro !== null){
                res.status(200).json(libro);
            }else{
                /*Pasa al middleware del error */
                next(new Error404('Libro no localizado'));
            }
             
        }catch(error){
            next(error);
            
        }
    };

    async creaLibro(req, res, next) {
        try{
            /*Estas 3 lineas de acontinuacion son para buscar el autor en otro documento de mongodb y copear su contenido para 
            ponerlo en un nuevo docuemnto para crear un libro.
            Aqui el libro queda enbutido con el autor, ESTOS PASOS SON "embedding" */
            const dataLibro = req.body;//req.body trae los datos que se envian en el cuerpo de la peticion
            const autorLibro = await autorModel.findById(dataLibro.autor);//busca el autor por id

            /*el spread operator " ... ", copea del objeto dataLibro, despues se crea un objeto interno
            que copea solo el contenido del autor gracias a " _doc "*/
            const libroCompleto = { ...dataLibro, autor: { ...autorLibro._doc} };
            const nuevoLibro = await libroModel.create(libroCompleto);//crea el libro con el autor ya copiado
            res.status(201).json({result:true, nuevoLibro: nuevoLibro}); 
        }catch(error){
            next(error);
        }
        
    }

    async actualizaLibroPorId(req,res, next){
        const id  = req.params.id;//req.params.id trae el id que se pasa por la url
        try{
            
            const libroResultado = await libroModel.findByIdAndUpdate(id, req.body);//aqui espera el id y los datos que vienen en el cuerpo de la peticion con req.body
            if(libroResultado !== null){
                res.status(200).json({result:true, mensaje: 'Libro actualizado con exito'});   
            }else{
                next(new Error404('Libro no localizado'));
            }
            
        }catch(error){
            next(error);
        }
    }

    async eliminaLibroPorId(req,res, next) {
        const id = req.params.id;//req.params.id trae el id que se pasa por la url
        try{
            const libroResultado = await libroModel.findByIdAndDelete(id);
            if(libroResultado !== null){
                res.status(200).send('El libro fue borrado con exito');    
            }else{
                next(new Error404('Libro no localizado'));
            }
                
        }catch(error){
            next(error);
        }
        
    }

    async listaLibrosParametros(req, res, next){
        try{
            
            const listaLibros = libroModel.find(procesaParametros(req.query));//re.query trae los parametros que se pasan por la url 
            //res.status(200).json(listaLibros);
            req.resultado = listaLibros;
            next();
        }catch(error){
            next(error);
        }
    }

}
/*Esta funcion resive los parametros de la ruta */
function procesaParametros(query){

    /*Destructuracion por que cuando le pasamos en la url por ejemplo ?editorial=Editorial Madrid, con la
            desestructuracion tomamos el valor de editorial de la url que es Editorial Madrid  */
    const { editorial, titulo, minPag, maxPag, nombreAutor, nacionalidadAutor } = query;
    
    /*La variable criterios comienza como un objeto vacío y sus propiedades se asignan dinámicamente 
    de acuerdo con los parámetros de búsqueda recibidos. Esto permite que cada parámetro sea opcional. */
    const criterios  = {};

    /*Cada if verifica si se ingreso el valor */
    if (editorial){
        /*en " criterios.editorial ", le decimos que cree dentro del objeto vacio la llave editorial,
        este llave es por que en mongoDB tenemos una llave editorial.  */
        criterios.editorial = new RegExp(editorial, 'i');
    }

    if(titulo){
        /*Esta es la forma de usar regex que nos da mongo */
        criterios.titulo = { $regex: titulo, $options: 'i'};
        console.log(criterios);
    }

    if(minPag || maxPag){
        criterios.paginas = {};
    }

    if(minPag){
        /*mayor o igual que por ejemplo (paginas >= minPag) minPag es lo que se le 
        pasa a la url (paginas >= 400 )*/
        criterios.paginas.$gte = minPag;
    }

    if(maxPag){
        /*menor o igual a lo que se le pase por la url. 
        Por ejemplo (paginas <= maxPag) maxPag es lo que se le pasa a la url (paginas <= 600) */
        criterios.paginas.$lte = maxPag ;
    }

    if(nombreAutor){
        /* Para definir este filtro, aplicamos un concepto diferente en los criterios de búsqueda, en 
        este caso lo definimos referenciando el campo dentro del esquema de Autores. Quedando el código 
        de esta forma: */
        criterios['autor.nombre'] = new RegExp(nombreAutor,'i');
    }

    if(nacionalidadAutor){
        /*Busca por subcampos dentro de un objeto (autor.nombre). 
        A partir del modelo definido, realizamos la búsqueda del nombre del autor utilizando el 
        operador de la forma criterios['autor.nombre'] para indicar que la búsqueda era por el 
        campo interno del esquema de autor.*/
        criterios['autor.nacionalidad'] = new RegExp(nacionalidadAutor,'i');
    }
    /*Retornamos por que .find() de Mongoose espera recibir un objeto con pares campo-valor que 
    indiquen los criterios de búsqueda: */
    return criterios;
}
export default new LibroController();