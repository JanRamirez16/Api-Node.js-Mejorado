import express from 'express';
import libroController from '../controllers/libroController.js';
import paginacion from '../middlewares/gestionPaginacion.js';

/*Te permite agrupar rutas en un archivo independiente y luego montarlo en la app principal 
con app.use().
Es una función middleware con métodos como get, post, put, delete, use, etc */
const routes = express.Router();

/*Consulta los libros:
Registra una ruta HTTP GET para la ruta literal /libros. Cuando llegue una petición GET a esa ruta, 
Express ejecutará la función listaLibros del libroController. Se pasa la referencia a la función 
(no se ejecuta ahora), se ejeecutan cuando hacemos peticiones desde el POSTMAN*/
routes.get('/libros',libroController.listaLibros, paginacion);
//Cosulta por parametros
routes.get('/libros/consulta', libroController.listaLibrosParametros, paginacion);
//Consulta un libro en particular
routes.get('/libros/:id', libroController.listaLibroPorId);
//Crear un libro
routes.post('/libros',libroController.creaLibro);
//Actualizar un libro
routes.put('/libros/:id', libroController.actualizaLibroPorId);
//Eliminar un libro
routes.delete('/libros/:id', libroController.eliminaLibroPorId);

/* Se coloca en el app.use del archivo index.js, cuando los exportamos tanto los 3 gets, el put, post y delete se guardan internamente
en routes y estan lista para usarse*/
//console.log('rutas:', routes);
export default routes;