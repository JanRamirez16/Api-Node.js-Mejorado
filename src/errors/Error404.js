import ErrorBase from './ErrorBase.js';
/*Este error es cuando no encuentra el enlace o no encuentra un libro o autor */
class Error404 extends ErrorBase{
    constructor() {
        super();
        this.message = 'Error 404: Recurso no encontrado';    
        this.status = 404;
    }
}

export default Error404;