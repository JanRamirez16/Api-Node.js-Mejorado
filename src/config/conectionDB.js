/*ODM: es un capa intermedia entre el backend y la base de datos, nos ayudara mongoose */
import mongoose from 'mongoose';

async function conectaBaseDeDatos(){
    /*Inicia la conexion con mongodb con connect devuelve una promesa */
    mongoose.connect(process.env.DB_CONNECTION_STRING);
    /*Aqui se devuelve un objeto que nos tiene moongose que nos servira para escuchar
    eventos, pero para escuchar estos eventos la clase se hereda de EventEmitter */   
    return mongoose.connection; 
}
//console.log('Moongose: ',mongoose.connection);
export default conectaBaseDeDatos;