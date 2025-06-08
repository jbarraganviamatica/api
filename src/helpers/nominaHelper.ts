import axios from "axios";
import { URL_MS_NOMINA } from "../globals/configuracion/environment";

export default class NominadHelper {

    static insert(urlEndpoint: string, payload: any): Promise<any> {
        return axios.post(
            `${ URL_MS_NOMINA }${ urlEndpoint }`,
            payload,
            { headers: { Authorization: `Bearer ${ global.token }` }}
        );        
    }

    static getByCod(url:string, codigo: any): Promise<any> {
        return axios.get(
            `${ URL_MS_NOMINA }${ url }${ codigo }`,
            { 
                headers: { Authorization : `Bearer ${ global.token }` } 
            }
        );
    }

    static getByCods(url:string, codigo: any, codigo2: any): Promise<any> {
        return axios.get(
            `${ URL_MS_NOMINA }${ url }${ codigo }/${ codigo2 }`,
            { 
                headers: { Authorization : `Bearer ${ global.token }` } 
            }
        );
    }
    
    static updatePersona(
        urlEndpoint: string, 
        cod: number, 
        payload: any
    ): Promise<any> {
        return axios.put(
            `${ URL_MS_NOMINA }${ urlEndpoint }${ cod }`,
            payload,
            { headers: { Authorization: `Bearer ${ global.token }` }}
        );
    }

    static update(
        urlEndpoint: string, 
        cod1: number | string,
        cod2: number | string,
        payload: any
    ): Promise<any> {
        return axios.put(
            `${ URL_MS_NOMINA}${ urlEndpoint }${cod1}/${cod2}`,
            payload,
            { headers: { Authorization: `Bearer ${ global.token }` }}
        );
    }

    static hardDeleteByCods(
        urlEndpoint: string, 
        codEmpresa: number,
        cod: number | string
        ): Promise<any> {
        return axios.delete(
            `${ URL_MS_NOMINA }${ urlEndpoint }hard-delete/${codEmpresa}/${cod}`,
            { 
                headers: { Authorization: `Bearer ${ global.token }` },
            }
        );
    }

}