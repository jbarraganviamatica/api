import axios from "axios";
import { URL_MS_VENTAS } from "../globals/configuracion/environment";

export default class VentasHelper {

    static getByCod(
        urlEndpoint: string,
        codEmpresa: number,
        cod: number | string
    ): Promise<any> {
        return axios.get(
            `${ URL_MS_VENTAS }${ urlEndpoint }/${ codEmpresa }/${ cod }`,
            {
                headers: { Authorization: `Bearer ${ global.token }` }
            }
        );
    };

    static getByQueryParams(urlEndpoint: string, query: any): Promise<any> {
        return axios.get(
            `${ URL_MS_VENTAS }${ urlEndpoint }`,
            {
                headers: { Authorization: `Bearer ${ global.token }` },
                params: { ...query }
            }
        )
    }

    static insert(urlEndpoint: string, payload: any): Promise<any> {
        return axios.post(
            `${ URL_MS_VENTAS }${ urlEndpoint }`,
            payload,
            { headers: { Authorization: `Bearer ${ global.token }` }}
        );        
    }

    static updateWithTwoParams(
        urlEndpoint: string, 
        cod: number, 
        cod2: number, 
        payload: any
    ): Promise<any> {
        return axios.put(
            `${ URL_MS_VENTAS }${ urlEndpoint }/${ cod }/${cod2}`,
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
            `${ URL_MS_VENTAS }${ urlEndpoint }hard-delete/${codEmpresa}/${cod}`,
            { 
                headers: { Authorization: `Bearer ${ global.token }` },
            }
        );
    }

}