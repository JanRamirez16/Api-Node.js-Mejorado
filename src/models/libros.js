import mongoose from 'mongoose';
import { autorSchema } from './autor.js'; /*Se usará dentro del libro para hacer embedding (insertar los datos del autor directamente dentro del documento del libro). */

/*Un esquema en Mongoose es la definición de la estructura de los documentos que vas a guardar en MongoDB. o tambien visto
como una plantilla de cómo será cada documento en la colección.
podemos aplicar validaciones nativas de moongose */
const librosSchema = new mongoose.Schema({
    id: {
        type: mongoose.Schema.Types.ObjectId,
    },
    titulo: {
        type: String,
        required: [true, 'El titulo del libro es obligatorio'],
    },
    editorial:{
        type: String,
        required: [true, 'La editorial del libro es obligatorio'],
        enum:{
            values: ['Alura', 'Alura latam', 'Casa de codigo'],/*Unicos valores que se aceptan otro no */
            message: 'Valor de editorial no valido. Valor enviado {VALUE}',
        }, 
    },
    precio:{
        type: Number,
        validate: {//validaciones personalizadas
            validator: (valor) => {
                return ((valor > 500 && valor < 1000) || (valor > 2000));
            },
            message: 'El precio del libro debe estar entre 500 y 1000 o debe ser mayor a 2000. Valor enviado {VALUE}',
        }
    },
    paginas:{
        type: Number,
        min: [30, 'El minimo de paginas valido es 30. Valor enviado: {VALUE}'],
        max: [1500, 'El maximo de paginas valido es 1500. Valor enviado: {VALUE}'], 
    },
    /*autor: {type: mongoose.Schema.Types.ObjectId, ref: 'autores', required: true},Referencia al modelo de autor, relacion entre documentos */
    autor: {
        type: autorSchema,
        required: [true, 'EL autor es obligatorio'],
    }, /*Aqui se embute el esquema del autor dentro del libro (subdocumento), llamdo embedding */
},{versionKey: false} /*Quita la version que crea automaticamente mongoose */); 

/*crea un modelo de Mongoose, que es la clase que te permite interactuar con la colección de MongoDB llamada libros.Como findById
findByIdAndDelete etc. donde 'libros' → nombre de la colección en MongoDB y librosSchema → esquema que define cómo lucen los documentos */
const libroModel = mongoose.model('libros',librosSchema);

export default libroModel;


/*Resumen:
* Esquema (Schema) → Define la estructura y reglas de los documentos.
* Modelo (Model) → Es la herramienta de Mongoose que permite crear, leer, actualizar y borrar documentos según ese esquema.
* Documento → Cada casa construida siguiendo el plano (un registro en la base de datos). */