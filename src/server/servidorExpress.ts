import express from 'express';
import { MS_IP, MS_PUERTO } from '../globals/configuracion/environment';

export default class ServidorExpress{
    public app   : express.Application;
    public puerto: number;
    public ip    : string;

    constructor(){
        this.app = express();
        this.puerto = MS_PUERTO;  
        this.ip = MS_IP; 
    }

    start(){
        this.app.listen(this.puerto, this.ip, () => {
            console.log( `Servidor levantado 28042025 http://${ this.ip }:${ this.puerto }`);
        });
    }
}