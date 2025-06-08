import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { ConCierreContableProcesoInterface, ConCierreContableUpdateByCodsInterface } from "../../../interfaces/financiero/contabilidad/conCierreContable.interface";
import { ConCierreContableModel } from '../../../entities/conCierreContableModel';
import ConPeriodoContableRepository from './repository';
import ConCierreContableRepository from "./repository";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";

export default class ConCierreContableComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }
    
    getAllCierreAperturaMensual(cnx: CnxInterface, codEmpresa: number, codSecPeriodo: number) {
        return new ConCierreContableRepository().getAllCierreAperturaMensual(cnx.cnxConsulta, codEmpresa, codSecPeriodo);
    }

    getByCod(
        cnx: CnxInterface,
        codEmpresa: number,        
        codCierreContable: number
    ) {
        return new ConPeriodoContableRepository().getByCod(
            cnx.cnxConsulta,
            codEmpresa,
            codCierreContable
        );
    }

    getMaxCodByCodSecPeriodo(
        cnx: CnxInterface,
        codEmpresa: number,
        codSecPeriodo: number
    ) {
        return new ConCierreContableRepository().getMaxCodByCodSecPeriodo(
            cnx.cnxConsulta,
            codEmpresa,
            codSecPeriodo
        );
    }

    getByAnioAndMes(
        cnx: CnxInterface,
        codEmpresa: number,        
        anio: number,
        mes: number
    ) {
        return new ConPeriodoContableRepository().getByAnioAndMes(
            cnx.cnxConsulta,
            codEmpresa,
            anio,
            mes
        );
    }

    async insert(cnx: CnxInterface, payload: ConCierreContableProcesoInterface) {
        try {
            
            const conCierreContableModel                = payload as unknown as ConCierreContableModel;
            conCierreContableModel.codUsuarioIng        = global.usuarioSistema.codUsuario;
            conCierreContableModel.estado               = 'A';
            conCierreContableModel.fecIngreso           = new Date();

            const respInsertar = await new ConPeriodoContableRepository().insert(cnx.cnxProceso, conCierreContableModel);

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('cierre contable'));

            return { codCierreContable: respInsertar.codCierreContable} ;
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

    async aperturarMes(
        cnx: CnxInterface,
        objCond: ConCierreContableUpdateByCodsInterface,
    ) {
        try {

            const conCierreContableModel            = new ConCierreContableModel
            conCierreContableModel.estado           = 'A';
            conCierreContableModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            conCierreContableModel.fecActualiza     = new Date();

            const respActualizar = await new ConCierreContableRepository().updateByCods(
                cnx.cnxProceso,
                objCond,
                conCierreContableModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('apertura mes'));
            
            return objCond.codCierreContable;
        } catch (error) {
            throw error;
        }
    }

    async cerrarMes(
        cnx: CnxInterface,
        objCond: ConCierreContableUpdateByCodsInterface,
    ) {
        try {
            const conCierreContableModel             = new ConCierreContableModel
            conCierreContableModel.estado            = 'C';
            conCierreContableModel.codUsuarioAct     = global.usuarioSistema.codUsuario;
            conCierreContableModel.fecActualiza      = new Date();

            const respActualizar = await new ConCierreContableRepository().updateByCods(
                cnx.cnxProceso,
                objCond,
                conCierreContableModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('cierre mes'));
            
            return objCond.codCierreContable;
        } catch (error) {
            throw error;
        }
    }
}