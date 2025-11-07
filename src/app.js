import express from 'express';/*Framework express */
import conectaBaseDeDatos from './config/conectionDB.js';/* */
import routes from './routes/index.js';
import gestionErrores from './middlewares/gestionErrores.js';
import gestion404 from './middlewares/gestion404.js';

const app = express();/*Se instancia express para usar sus metodos */

/* Los middlewares se ejecutan en orden, de arriba hacia abajo, de izquierda a derecha. 
Si no enviamos next() o send, el flujo se detiene ahi.
Este es un ejemplo.
app.get('/libros',(req, res, next) => {
    console.log('Código del nuevo middleware');
    next();
});
*/ 
routes(app);/*Llama a las rutas del index.js*/ 

/*Este Middleware espara la gestion de rutas no encontradas, se ejecuta por que Router de express
ya maneja internamente next() entonces cuando no encuntra la rutas se pasa al siguiente*/
app.use(gestion404); 
app.use(gestionErrores); /*Middleware para la gestion de errores, va despues de las rutas por que si no no funcionaria */          

/*Podemos usar await fuera de async por que tenemos en el package.json el type: module */ 
const db = await conectaBaseDeDatos();

/*Tanto "on" y "once" vienen del sistema de eventos de node js llamado EventEmmiter y esto es por que
como usamos moongose.connection, el objeto db hereda de EventEmitter, tanto on y once son escuchadores
que reaccionan cuando un evento ocurre.

* on('error'): Escucha el evento 'error' cada vez que ocurre algo como perdidia de conexon en la base de 
datos o si hay un error en la red, cabe recalcar que simpre que pasa algo se emite un eveneto nuevo.

* once('open'): Lo escucha solo una vez y luego se elimina, 'open' es el evento que indica que la conexion con la
base de datos MongoDb se establecio correctamente. Esto quiere decir que una vez abierta la conexion, ya
no se volvera a emitir 'open', a menos que volvamos a reinciar el servidor*/
db.on('error',(error) => {
    console.log('Error de conexion a la base de datos', error);
});

db.once('open',() => {
    console.log('Base de datos conectada con exito');
});

export default app;

