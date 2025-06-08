import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxpProvAccionistaRepository from './repository';
import { NO_ACTUALIZA_REGISTRO, NO_ELIMINA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { CxpProvAccionistaModel } from '../../../entities/cxpProvAccionistaModel';
import { CxpProvAccionistaIngresarInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpProvAccionista.interface ';

export default class CxpProvAccionistaComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    async insert(cnx: CnxInterface, payload: CxpProvAccionistaIngresarInterface) {
        try {
            
            const cxpProvAccionistaModel = payload as CxpProvAccionistaModel;
           
            const respIngresar = await new CxpProvAccionistaRepository().insert(cnx.cnxProceso, cxpProvAccionistaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('prov accionista'));
            
            return payload.codProvAccionista
            
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codProvAccionista: number, 
        payload: CxpProvAccionistaIngresarInterface
    ) {
        try {
            const cxpProvAccionistaModel = payload as CxpProvAccionistaModel;

            const resp = await new CxpProvAccionistaRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codProvAccionista,
                cxpProvAccionistaModel
            );

            if (resp.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('prov accionista'));
                
            return codProvAccionista;
        } catch (error) {
            throw error;
        }        
    }

    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error('Method not implemented.');
    }

    async hardDelete(
        cnx: CnxInterface, 
        codEmpresa:number, 
        codProvAccionista: number, 
        ){
        try {
            const resp = await new CxpProvAccionistaRepository().hardDelete(
                cnx.cnxProceso,
                codEmpresa,
                codProvAccionista,
            );

            if (resp.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('prov accionista'));

            return codProvAccionista;

        } catch (error) {
            throw error;
        }
    }

}