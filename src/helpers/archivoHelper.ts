import axios from "axios";
import { URL_ARCHIVO_BASE64, URL_ARCHIVO_BASE64_REING } from '../globals/archivo/urlEndpoints';
import { URL_MS_ARCHIVO } from "../globals/configuracion/environment";
import { ArchivoInterface } from '../interfaces/configuracion/archivo.interface';

export default class ArchivoHelper {

    static async validSendArchivo(objArchivo: ArchivoInterface, nomObjArchivo: string) {
        try {
            const {
                accion,
                b64,
                ruta  
            } = objArchivo;

            switch (accion) {
                case 'I':
                    if (!b64)
                        throw new Error(`'${ nomObjArchivo }.b64' es requerido`);

                    if (ruta)
                        throw new Error(`'${ nomObjArchivo }.ruta' no es requerida`);

                    break;
                case 'A':
                    if (!b64)
                        throw new Error(`'${ nomObjArchivo }.b64' es requerido`);

                    if (!ruta)
                        throw new Error(`'${ nomObjArchivo }.ruta' es requerida`);
                        
                    break;
                case 'E':
                    if (!ruta)
                        throw new Error(`'${ nomObjArchivo }.ruta' es requerida`);
                    
                    if (b64)
                        throw new Error(`'${ nomObjArchivo }.b64' no es requerido`);

                    break;
                default:
                    break;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    static async sendArchivo(codEmpresa: number, objArchivo: ArchivoInterface) {
        try {
            const {
                accion,
                b64,
                ruta  
            } = objArchivo;

            let pasoRealizado      = 0,
                rutaGenerada       = '',
                archivoB64Anterior = '';

            switch (accion) {
                case 'I':
                    const objIngArchivo = {
                        codEmpresa,
                        archivo: b64
                    };
                    
                    const { data: { data: respIngArchivo } } = await ArchivoHelper.insert(URL_ARCHIVO_BASE64, objIngArchivo);

                    rutaGenerada  = respIngArchivo.nombreArchivo;
                    pasoRealizado = 1;                            

                    break;
                case 'A':
                    const objQueryAct = {
                        codEmpresa,
                        nombreArchivo: ruta
                    };

                    const { data: { data: respArchivoAct } } = await ArchivoHelper.getByNomArchivo(URL_ARCHIVO_BASE64, objQueryAct);

                    archivoB64Anterior = respArchivoAct.archivoB64;

                    const objActArchivo = {
                        codEmpresa,
                        nombreArchivo: ruta,
                        archivo      : b64 
                    };
                    
                    const { data: { data: respActArchivo } } = await ArchivoHelper.update(URL_ARCHIVO_BASE64, objActArchivo); 
                    
                    rutaGenerada  = respActArchivo.nombreArchivo;
                    pasoRealizado = 2;

                    break;
                case 'E':
                    const objQueryElim = {
                        codEmpresa,
                        nombreArchivo: ruta
                    };

                    const { data: { data: respArchivoElim } } = await ArchivoHelper.getByNomArchivo(URL_ARCHIVO_BASE64, objQueryElim);

                    archivoB64Anterior = respArchivoElim.archivoB64;
                    
                    const objElimArchivo = {
                        codEmpresa,
                        nombreArchivo: ruta
                    };

                    await ArchivoHelper.hardDelete(URL_ARCHIVO_BASE64, objElimArchivo);

                    rutaGenerada = ruta;
                    pasoRealizado = 3;

                    break;
                case 'R':
                    const objReingArchivo = {
                        codEmpresa,
                        nombreArchivo: ruta,
                        archivo: b64
                    };
                    
                    await ArchivoHelper.insert(URL_ARCHIVO_BASE64_REING, objReingArchivo);
                    break;
                default:
                    break;
            }

            return {
                pasoRealizado,
                rutaGenerada,
                archivoB64Anterior
            }
        } catch (error) {
            throw error;
        }
    }

    static getByNomArchivo(urlEndpoint: string, query: any): Promise<any> {
        return axios.get(
            `${ URL_MS_ARCHIVO }${ urlEndpoint }`,
            { 
                headers: { Authorization : `Bearer ${ global.token }` },
                params : { ...query }
            }
        );
    }

    static insert(urlEndpoint: string, payload: any): Promise<any> {
        return axios.post(
            `${ URL_MS_ARCHIVO }${ urlEndpoint }`,
            payload,
            { 
                headers: { 
                    Authorization : `Bearer ${ global.token }`, 
                    codModulo     : global.codModulo,
                    codOpcion     : global.codOpcion
                } 
            }
        );
    }
    
    static update(urlEndpoint: string, payload: any): Promise<any> {
        return axios.put(
            `${ URL_MS_ARCHIVO }${ urlEndpoint }`,
            payload,
            { 
                headers: { Authorization : `Bearer ${ global.token }` },
            }
        );
    }

    static hardDelete(urlEndpoint: string, payload: any): Promise<any> {
        return axios.delete(
            `${ URL_MS_ARCHIVO }${ urlEndpoint }`,
            { 
                headers: { Authorization: `Bearer ${ global.token }` },
                data: { ... payload }
            }
        );
    }    

}