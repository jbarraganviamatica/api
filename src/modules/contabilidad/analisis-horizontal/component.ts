import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { ConAnalisisHorizontalGetAllInterface } from '../../../interfaces/financiero/contabilidad/conAnalisisHorizontal.interface';
import ConAnalisisHorizontalRepository from './repository';

export default class ConAnalisisHorizontalComponent implements ComponentInterface {

    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    async getAllByCondiciones(cnx: CnxInterface, condiciones: ConAnalisisHorizontalGetAllInterface) {
        try {
            const { 
                anioDesde, 
                anioHasta, 
                mesDesde, 
                mesHasta 
            } = condiciones;    

            const mesDesdeStr = String(mesDesde).padStart(2, '0');
            const mesHastaStr = String(mesHasta).padStart(2, '0');

            const ultDiaMesHastaIni = new Date(anioDesde, mesHasta, 0).getDate();
            const ultDiaMesHastaFin = new Date(anioHasta, mesHasta, 0).getDate();
            
            condiciones.fecDesdeIni = `${ anioDesde }-${ mesDesdeStr }-01`;
            condiciones.fecHastaIni = `${ anioDesde }-${ mesHastaStr }-${ ultDiaMesHastaIni }`;
            
            condiciones.fecDesdeFin = `${ anioHasta }-${ mesDesdeStr }-01`;
            condiciones.fecHastaFin = `${ anioHasta }-${ mesHastaStr }-${ ultDiaMesHastaFin }`;

            condiciones.codUsuario = global.usuarioSistema.codUsuario;

            const [ registros ] = await new ConAnalisisHorizontalRepository().getAllByCondiciones(cnx.cnxProceso, condiciones);

            return {
                registros
            };
        } catch (error) {
            throw error;
        }
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }

}