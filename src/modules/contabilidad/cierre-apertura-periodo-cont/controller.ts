import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_REGISTRO, NO_TIENE_DETALLE } from '../../../globals/seguridad/mensajes';
import { ConPeriodoCabClavesInterface, ConPeriodoContableGetAllInterface, ConPeriodoContableIngInterface, ConPeriodoContableProcesoInterface } from '../../../interfaces/financiero/contabilidad/conPeriodoContable.interface';
import ConPeriodoContableComponent from './component';
import { ConCierreContableModel } from '../../../entities/conCierreContableModel';
import ConCierreContableComponent from '../cierre-apertura-mensual/component';
import { MESES_SIN_CERRAR } from '../../../globals/financiero/mensajes';
import { ConCierreContableProcesoInterface } from '../../../interfaces/financiero/contabilidad/conCierreContable.interface';

export default class ConPeriodoContableController implements ControllerInterface {
    
    /**
     * @description Lista cierre y apertura de periodo contable por filtros 
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as ConPeriodoContableGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            return new ConPeriodoContableComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }


    /**
     * @description Lista periodo contable por cod
     * @param req 
     * @returns ConPeriodoContableModel
    */
    async getByCod(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codSecPeriodo     = Number(req.params.codSecPeriodo);

            const [ datosMovimiento ] = await new ConPeriodoContableComponent().getByCod(
                cnx,
                codEmpresa,
                codSecPeriodo
            );

            if(!datosMovimiento)
                throw new Error(NO_EXISTE_REGISTRO(''));
            
            return datosMovimiento;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar periodo contable por cod empresa para combo
     * @param req 
     * @returns array
    */
     async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa          = Number(req.params.codEmpresa);
    
            const datosPeriodo = await new ConPeriodoContableComponent().getCombo(cnx, codEmpresa);

            if(!datosPeriodo)
                throw new Error(NO_EXISTE_REGISTRO('perido contable'));
                                    
            return datosPeriodo;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar periodo contable por max periodo
     * @param req 
     * @returns array
    */
    async getMaxPeriodo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa          = Number(req.params.codEmpresa);
    
            return await new ConPeriodoContableComponent().getMaxPeriodo(cnx, codEmpresa);
           
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresa cierre y apertura de periodo contable
     * @param req 
     * @returns codSecPeriodo
    */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        const {
            cabecera,
            arrIngDetMeses
        } = req.body as ConPeriodoContableIngInterface;

        const { codEmpresa } = cabecera;

        return cnx.cnxProceso.transaction(async (conn:EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn 
                };

                if(arrIngDetMeses.length === 0)
                    throw new Error(NO_TIENE_DETALLE('arrIngDetMeses'));

                const codSecPeriodo = await new ConPeriodoContableComponent().insert(cnxTran, cabecera);

                const objPeriodoCabClaves: ConPeriodoCabClavesInterface = {
                    codEmpresa,
                    codSecPeriodo
                };

                await this.insertDetMesesPeriodo(
                    cnxTran,
                    objPeriodoCabClaves,
                    arrIngDetMeses
                );

                return {
                    codSecPeriodo
                };
            } catch (error) {
                throw error;
            }
        });
    }

    private async insertDetMesesPeriodo(
        cnx: CnxInterface,
        objPeriodoCabClaves: ConPeriodoCabClavesInterface,
        arrIngDetMeses: ConCierreContableProcesoInterface[]
    ) {
        try {
            const conCierreContableComponent = new ConCierreContableComponent();

            const { codEmpresa, codSecPeriodo } = objPeriodoCabClaves;

            const [ datoSecuencia ] = await conCierreContableComponent.getMaxCodByCodSecPeriodo(
                cnx,
                codEmpresa,
                codSecPeriodo
            );

            let codCierreContable = 1;

            if(datoSecuencia.codCierreContable)
                codCierreContable = datoSecuencia.codCierreContable + 1;

            for(const detallePeriodo of arrIngDetMeses) {
                detallePeriodo.codEmpresa           = codEmpresa;
                detallePeriodo.codSecPeriodo        = codSecPeriodo;
                detallePeriodo.codCierreContable    = codCierreContable;

                await conCierreContableComponent.insert(cnx, detallePeriodo);                
                codCierreContable++;                
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Actualiza cierre y apertura de periodo contable
     * @param req 
     * @returns codSecPeriodo
    */
    update(req: Request) {
        const cnx: CnxInterface     = req.conn;
        const codEmpresa            = Number(req.params.codEmpresa);
        const codSecPeriodo         = Number(req.params.codSecPeriodo);
        const payload               = req.body as ConPeriodoContableProcesoInterface;

        return new ConPeriodoContableComponent().update(
            cnx,
            codEmpresa,
            codSecPeriodo,
            payload
        );
    }

    /**
     * @description Cierre de periodo contable (forma logica) 
     * @param req 
     * @returns codSecPeriodo
    */
    delete(req: Request) {
        const cnx: CnxInterface     = req.conn;
        const codEmpresa            = Number(req.params.codEmpresa);
        const codSecPeriodo         = Number(req.params.codSecPeriodo);

        return new ConPeriodoContableComponent().delete(
            cnx,
            codEmpresa,
            codSecPeriodo
        );
    }

    /**
     * @description Apertura de periodo contable
     * @param req 
     * @returns codSecPeriodo
    */
    aperturarPeriodo(req: Request) {
        const cnx: CnxInterface     = req.conn;
        const codEmpresa            = Number(req.params.codEmpresa);
        const codSecPeriodo         = Number(req.params.codSecPeriodo);
        const payload               = req.body as ConPeriodoContableProcesoInterface;

        const conCierreContableModel = new ConCierreContableModel;

    
        return new ConPeriodoContableComponent().aperturarPeriodo(
            cnx,
            codEmpresa,
            codSecPeriodo,
            payload
        );
    }

    /**
     * @description Cierre de periodo contable
     * @param req 
     * @returns codSecPeriodo
    */
    async cerrarPeriodo(req: Request) {
        try {
            const cnx: CnxInterface     = req.conn;
            const codEmpresa            = Number(req.params.codEmpresa);
            const codSecPeriodo         = Number(req.params.codSecPeriodo);
            const fecIniPeriodo         = String(req.params.fecIniPeriodo);
            const payload               = req.body as ConPeriodoContableProcesoInterface;

            const fecAnio = fecIniPeriodo.substring(0,4);

            const arrPeriodo = await new ConCierreContableComponent().getAllCierreAperturaMensual(cnx, codEmpresa, codSecPeriodo);
            
            let arrPeriodoAbierto = arrPeriodo.filter((elem) => elem.estado === 'Abierto');

            if(arrPeriodoAbierto.length > 0)
                throw new Error(MESES_SIN_CERRAR);
            
            return new ConPeriodoContableComponent().cerrarPeriodo(
                cnx,
                codEmpresa,
                codSecPeriodo,
                payload
            );
        } catch (error) {
            throw error;
        }
    }
}