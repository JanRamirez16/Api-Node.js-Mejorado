import http from 'http';

const rutas = {
    '/': 'Formacion Node + Express + MongoDB',
    '/autores': 'Estos son los autores',
    '/libros': 'Estos son los libros',
    '/categorias': '<strong>Estas son las categorias</strong>'
};

/*A través del método createServer, cada vez que el servidor HTTP recibe una solicitud, se ejecutará la función de devolución de llamada 
pasada al método. */
const server = http.createServer((req, res) => {
    //console.log(req.headers);
    console.log(req.url);
    res.writeHead(200, {'Content-Type': 'text/plain'});//cabezera
    res.end(rutas[req.url] || '404 No encontrado');//cuerpo
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');    
});  