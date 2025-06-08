import axios from "axios";
import { URL_MS_INVENTARIO } from "../globals/configuracion/environment";

export default class InventarioHelper {

    static getByQueryParams(urlEndpoint: string, query: any): Promise<any> {
        return axios.get(
            `${ URL_MS_INVENTARIO }${ urlEndpoint }`,
            {
                headers: { Authorization: `Bearer ${ global.token }` },
                params: { ...query }
            }
        );
    }

    static getByCod(
        urlEndpoint: string,
        codEmpresa: number,
        cod: number | string
    ): Promise<any> {
        return axios.get(
            `${ URL_MS_INVENTARIO }${ urlEndpoint }/${ codEmpresa }/${ cod }`,
            {
                headers: { Authorization: `Bearer ${ global.token }` }
            }
        );
    };

    static insert(urlEndpoint: string, payload: any): Promise<any> {
        return axios.post(
            `${ URL_MS_INVENTARIO }${ urlEndpoint }`,
            payload,
            { 
                headers: { Authorization: `Bearer ${ global.token }` } 
            }
        );
    }

}