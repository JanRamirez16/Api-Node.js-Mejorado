import mongoose from 'mongoose';
/*Gestion global para todos los modelos.

Entonces aqui estamos implementado globalmente que cualquier string debe llevar valor
Con set le decimos que va a ahcer una validacion de tipo validate a todos los String que entren,
el objeto Mongoose la ejecuta automáticamente cada vez que intenta guardar un documento en la base de datos.
Entonces Valor es enviado desde moongose que retornara true o false. message solo se usa si validator
devuelve un false y usamos de desestructuracion para decirle que solo queremos el valor path del objeto que Mongoose 
pasa internamente Moongose lanza un error de tipo ValidationError.
Con trim() quitamos espacios al inicio y al final de una cadena, asi evitamos que se envien espacios inesecarios
en la base de datos

EXPLICACION DEL MAESTRO:
Este código definirá la propiedad de validate para todos los campos String en los Schemas definidos con 
Mongoose, es decir, define un validador personalizado para todos estos campos. De esta manera, el valor 
de esta propiedad sigue la misma sintaxis que aprendimos para definir un validador personalizado: tiene 
una función validator, que devuelve verdadero solo si el valor proporcionado es diferente de una cadena 
vacía; y también tiene una propiedad message, que contiene un mensaje de error personalizado que indica 
qué campo se proporcionó en blanco.*/
mongoose.Schema.Types.String.set('validate', {
    validator: (valor) => valor.trim() != '',
    message: ({path}) => `El campo ${path} es obligatorio`,
});
