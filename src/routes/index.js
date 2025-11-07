import express from 'express';
import librosRoutes from './libroRoutes.js';
import autorRoutes from './autorRoutes.js';

const routes = (app) => {/*Recibe la instancia de express en " app.js " */
    //Definimos la ruta principal
    app.get('/', (req, res) => {
        res.status(200).send('Formacion Node + Express + MongoDB con servidor Express');
    });
    /*express.json es el middleware que su función es transformar el cuerpo (body) de las peticiones 
    en formato JSON a un objeto JavaScript accesible en req.body, este middleware va a pasar si o si, en caso de que no
    se envie un body en formato JSON, no pasara nada y pasara al sguiente middleware.
    Cabe recalcar que van en orden va de izquierda a derecha.
    Cuando hacemos peticiones desde el postman, Express revisa todos los routers montados con app.use(). Como ya se dijo de izquierda
    a derecha. En Express, el flujo se detiene cuando una ruta responde al cliente. si en librosRoutes responde ya no pasa a autorRoutes.
    A menos que se lo dejemos explicitamente con next()*/
    app.use(express.json(), librosRoutes, autorRoutes);

};
//console.log(librosRoutes.stack);
export default routes;