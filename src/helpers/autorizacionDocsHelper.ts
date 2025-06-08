import axios from 'axios';
import { URL_MS_AUTORIZACION_DOCS } from '../globals/configuracion/environment';

export default class AutorizacionDocsHelper {

    static firmarDoc(urlEndpoint: string, payload: any): Promise<any> {
        return axios.post(
            `${ URL_MS_AUTORIZACION_DOCS }${ urlEndpoint }`,
            payload,
            {
                headers: { Authorization: `Bearer ${ global.token }` }
            }
        );
    }

}