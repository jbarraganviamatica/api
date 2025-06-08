import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { AfiHistoricoDepreciacionIngresarInterface  } from '../../../interfaces/financiero/activos-fijos/afiHistoricoDepreciacion.interface';
import AfiHistoricoDepreciacionRepository from './repository';
import { AfiHistoricoDepreciacionModel } from "../../../entities/afiHistoricoDepreciacionModel";
import { NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";

export default class AfiHistoricoDepreciacionComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }
    
    async insert(
        cnx: CnxInterface,
        payload: AfiHistoricoDepreciacionIngresarInterface) {
        try {
            const afiHistoricoDepreciacionModel = payload as AfiHistoricoDepreciacionModel;

            afiHistoricoDepreciacionModel.codUsuario  = global.usuarioSistema.codUsuario;
            afiHistoricoDepreciacionModel.fecIngreso     = new Date();
            const respIngresar = await new AfiHistoricoDepreciacionRepository().insert(cnx.cnxProceso, afiHistoricoDepreciacionModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `historico depreciacion (${afiHistoricoDepreciacionModel.codActivo})`
                ));

            return respIngresar.codActivo
            
        } catch (error) {
            throw error;
        }
    }
    
    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }
    
}