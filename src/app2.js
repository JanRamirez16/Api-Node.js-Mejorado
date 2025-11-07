import express from 'express';
const app = express();
app.use(express.json());/*Todo lo que venga transformalo a json */

const librosActuales = [
    {
        id: 1,
        titulo: 'El señor de los anillos',
    },
    {
        id: 2,
        titulo: 'Don Quijote'
    },
];

//Funcion para buscar libros por id
const buscaLibro = (id) => {
    return librosActuales.findIndex(libro => libro.id === id);
};

//Endpoint Raiz
app.get('/', (req,res) => {
    res.status(200).send('Formacion Node + Express + MongoDB con servidor Express');
});

/*EndPoint
res = es lo que el responde el servidor al cliente
Get = es para consulta */
app.get('/libros', (req,res) => {
    res.status(200).json(librosActuales);
});

/*La palabra id en el endpoint tien que ser igual en params */
app.get('/libros/:id',(req,res) => {
    const index = buscaLibro(Number(req.params.id));
    res.status(200).json(librosActuales[index]);

});

/*Post = Envio de datos nuevos o en nuestro caso creacion de un nuevolibro */
app.post('/libros',(req,res) => {
    librosActuales.push(req.body);
    res.status(201).send('Libro resgistrado correctamente...');
});

/*Put = Actualizar */
app.put('/libros/:id',(req,res) => {
    const index = buscaLibro(Number(req.params.id));
    librosActuales[index].titulo = req.body.titulo;
    res.status(200).json(librosActuales);
});

/*Eliminar* */
app.delete('/libros/:id',(req,res) => {
    const index = buscaLibro(Number(req.params.id));
    librosActuales.splice(index,1);
    res.status(200).send('El libro fue borrado con exito');
});


export default app;

