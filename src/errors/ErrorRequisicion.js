import ErrorBase from './ErrorBase.js';
class ErrorRequisicion extends ErrorBase{
    constructor(value = '', message = '', status = 400){
        super();//se ejercuta el constructor del padre ErrorBase
        
        if(message == ''){
            message = `Error: Valor del ID del documento no corresponde - ID:${value}`;
            this.message = message;
            this.status = status;
        }
    }
}

export default ErrorRequisicion;