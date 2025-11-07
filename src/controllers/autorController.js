import Error404 from '../errors/Error404.js';
import { autorModel } from '../models/index.js';

class AutorController {
    async listaAutores(req, res, next) {
        try{
            const listaAutores = autorModel.find({});
            req.resultado = listaAutores;
            next();
            
        }catch(error){
            next(error);
        }
        
    }

    async listaAutorPorId(req, res, next){
        const id  = req.params.id;
        try{
            const autor = await autorModel.findById(id);
            if(autor !== null){
                res.status(200).json(autor); 
            }else{
                next(new Error404('Autor no localizado'));
                //res.status(404).send({message: 'autor no encontrado'});
            }
            
        }catch(error){
            next(error);
        }
    };

    async creaAutor(req, res, next) {
        try{
            const nuevoAutor = await autorModel.create(req.body);
            res.status(201).json({result:true, nuevoAutor: nuevoAutor}); 
        }catch(error){
            next(error);
        }
        
    }

    async actualizaAutorPorId(req, res, next){
        const id  = req.params.id;
        try{
            const autorResulado = await autorModel.findByIdAndUpdate(id, req.body);
            
            if(autorResulado !== null){
                res.status(200).json({result:true, mensaje: 'Autor actualizado con exito'}); 
            }else{
                next(new Error404('Autor no localizado'));
            }
            
        }catch(error){
            next(error);
        }
    }

    async eliminaAutorPorId(req, res, next) {
        const id = req.params.id;
        try{
            const resultadoAutor = await autorModel.findByIdAndDelete(id);
            if(resultadoAutor !== null){
                res.status(200).send('El autor fue borrado con exito');      
            }else{
                next(new Error404('Autor no localizado'));
            }
            
        }catch(error){
            next(error);
        }   
        
    }
}

export default new AutorController();