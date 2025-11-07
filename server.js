import 'dotenv/config';/*Carga lo que esta en el .env, funciona por que es global en Node.js*/
import app from './src/app.js';/* importamos el app que tiene el  */
//const PORT = 3000;

/*Inicia el servidor y lo pone a escuchar peticiones como get, put y delete. Despues de que 
se ejecute el servidor se ejecuta el callback.
process.env.PORT, es una varibale de ambiente*/
app.listen(process.env.PORT, () => {
    console.log('Server running at http://localhost:3000/');    
});