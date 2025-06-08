import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxpMovPagosRepository from './repository';
import { NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { CxpMovPagosModel } from '../../../entities/cxpMovPagosModel';
import { CxpMovPagosProcesoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovPagos.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';

export default class CxpMovPagosComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    getAllByCodCabTransaccion(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabTransaccion: string,
    ) {
        return new CxpMovPagosRepository().getAllByCodCabTransaccion(
            cnx.cnxConsulta,
            codEmpresa,
            codCabTransaccion
        );
    }

    async insert(cnx: CnxInterface, payload: CxpMovPagosProcesoInterface, numInvocAntSecuencia: number = 0) {
        try {
            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'sec_mov_pagos',
                numInvocAntSecuencia
            );
            const cxpMovPagosModel = payload as CxpMovPagosModel;
            cxpMovPagosModel.secMovPago = valParametro;
           
            const respIngresar = await new CxpMovPagosRepository().insert(cnx.cnxProceso, cxpMovPagosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('mov pagos'));
            
            return valParametro
            
        } catch (error) {
            throw error;
        }
    }
    
    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error('Method not implemented.');
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error('Method not implemented.');
    }

}