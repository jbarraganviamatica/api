import axios from "axios";
import { URL_MS_SEGURIDAD } from "../globals/configuracion/environment";
import { URL_PERSONA_GET_BY_ID_AND_NUM } from "../globals/seguridad/urlEndpoints";

export default class SeguridadHelper {

    static async getPersona(tipoIdentificacion: string, numIdentificacion: string): Promise<any> {                
        return await axios.get(
            `${ URL_MS_SEGURIDAD }${ URL_PERSONA_GET_BY_ID_AND_NUM }${ tipoIdentificacion }/${ numIdentificacion }`,
            { 
                headers: { Authorization : `Bearer ${ global.token }` } 
            }            
        );
    }

    static insert(urlEndpoint: string, payload: any): Promise<any> {
        return axios.post(
            `${ URL_MS_SEGURIDAD }${ urlEndpoint }`,
            payload,
            { headers: { Authorization: `Bearer ${ global.token }` }}
        );        
    }

    static getByCod(url:string, codigo: any): Promise<any> {
        return axios.get(
            `${ URL_MS_SEGURIDAD }${ url }${ codigo }`,
            { 
                headers: { Authorization : `Bearer ${ global.token }` } 
            }
        );
    }

    static getByCodWithQueryParams(url:string, query: any): Promise<any> {
        return axios.get(
            `${ URL_MS_SEGURIDAD }${ url }`,
            { 
                headers: { Authorization : `Bearer ${ global.token }` },
                params: { ...query }
            }
        );
    }
    
    static updatePersona(
        urlEndpoint: string, 
        cod: number, 
        payload: any
    ): Promise<any> {
        return axios.put(
            `${ URL_MS_SEGURIDAD }${ urlEndpoint }${ cod }`,
            payload,
            { headers: { Authorization: `Bearer ${ global.token }` }}
        );
    }

    static delete(urlEndpoint: string, cod: number): Promise<any> {
        return axios.delete(
            `${ URL_MS_SEGURIDAD }${ urlEndpoint }${ cod }`,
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
            `${ URL_MS_SEGURIDAD}${ urlEndpoint }${cod1}/${cod2}`,
            payload,
            { headers: { Authorization: `Bearer ${ global.token }` }}
        );
    }
        
    static updateSimple(
        urlEndpoint: string, 
        cod1: number | string,
        payload: any
    ): Promise<any> {
        return axios.put(
            `${ URL_MS_SEGURIDAD}${ urlEndpoint }${cod1}`,
            payload,
            { headers: { Authorization: `Bearer ${ global.token }` }}
        );
    }

    static hardDelete(urlEndpoint: string, cod1: number | string): Promise<any> {
        return axios.delete(
            `${ URL_MS_SEGURIDAD }${ urlEndpoint }hard-delete/${cod1}`,
            { 
                headers: { Authorization: `Bearer ${ global.token }` },
            }
        );
    }

    static hardDeleteWithQueryParams(urlEndpoint: string, query: any): Promise<any> {
        return axios.delete(
            `${ URL_MS_SEGURIDAD }${ urlEndpoint }hard-delete`,
            { 
                headers: { Authorization: `Bearer ${ global.token }` },
                params: { ...query }
            }
        );
    }

}