import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { ConCierreContableUpdateByCodsInterface } from '../../../interfaces/financiero/contabilidad/conCierreContable.interface';
import ConCierreContableComponent from './component';
import ConAsientoContableCabComponent from '../asiento-contable-cab/component';
import ConCabMayorizacionComponent from '../cab-mayorizacion/component';
import { ConCabMayorizacionObjCondInterface } from '../../../interfaces/financiero/contabilidad/conCabMayorizacion.interface';
import { EntityManager } from 'typeorm';
import ConPeriodoContableComponent from '../cierre-apertura-periodo-cont/component';
import { PERIODOS_ANTERIORES_SIN_CERRAR } from '../../../globals/financiero/mensajes';

export default class ConCierreContableController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Lista cierre y apertura mensual
     * @param req 
     * @returns array
    */
     getAllCierreAperturaMensual(req: Request) {
        try {
            const cnx: CnxInterface   = req.conn;
            const codEmpresa          = Number(req.params.codEmpresa); 
            const codSecPeriodo       = Number(req.params.codSecPeriodo);

            return new ConCierreContableComponent().getAllCierreAperturaMensual(cnx, codEmpresa, codSecPeriodo);

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista cierre y apertura mensual por cod
     * @param req 
     * @returns ConCierreContableModel
    */
    async getByCod(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCierreContable = Number(req.params.codCierreContable);

            const [ datosMovimiento ] = await new ConCierreContableComponent().getByCod(
                cnx,
                codEmpresa,
                codCierreContable
            );

            if(!datosMovimiento)
                throw new Error(NO_EXISTE_REGISTRO('mes por cerrar o aperturar'));
            
            return datosMovimiento;
        } catch (error) {
            throw error;
        }
    }

    insert(req: Request) {
        throw new Error('Method not implemented.');
    }

    update(req: Request) {
        throw new Error('Method not implemented.');
    }

    delete(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Apertura mensual
     * @param req 
     * @returns codCierreContable
    */
    async aperturarMes(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const codEmpresa            = Number(req.params.codEmpresa);
                const codCierreContable     = Number(req.params.codCierreContable);
                const codSecPeriodo     = Number(req.params.codSecPeriodo);

                await this.desMayorizar(
                    cnxTran,
                    codEmpresa,
                    codCierreContable
                );

                const objCond: ConCierreContableUpdateByCodsInterface = {
                    codEmpresa,
                    codCierreContable,
                    codSecPeriodo
                }

                return new ConCierreContableComponent().aperturarMes(
                    cnxTran,
                    objCond,
                );

            } catch (error) {
                throw error;
            }
        });
    }

    /**
     * @description Cierre mensual
     * @param req 
     * @returns codCierreContable
    */
    async cerrarMes(req: Request) {
         const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const codEmpresa            = Number(req.params.codEmpresa);
                const codCierreContable     = Number(req.params.codCierreContable);
                const codSecPeriodo     = Number(req.params.codSecPeriodo);

                const [dtsPeriodo] = await new ConPeriodoContableComponent().getByCod(
                    cnx,
                    codEmpresa,
                    codSecPeriodo
                );

                const periodos = await new ConPeriodoContableComponent().getAllPeriodosByFecInicio(
                    cnxTran,
                    codEmpresa,
                    String(dtsPeriodo.inicioPeriodo)
                );

                const periodosCerrados = periodos.filter(det => det.estPeriodo == 'C').length;
                
                if(periodosCerrados < periodos.length)
                    throw new Error(PERIODOS_ANTERIORES_SIN_CERRAR);
                
                await this.mayorizar(
                    cnxTran,
                    codEmpresa,
                    codCierreContable
                );
                const objCond: ConCierreContableUpdateByCodsInterface = {
                    codEmpresa,
                    codCierreContable,
                    codSecPeriodo
                }

                return new ConCierreContableComponent().cerrarMes(
                    cnxTran,
                    objCond,
                );

            } catch (error) {
                throw error;
            }
        });
    }


    async mayorizar(
        cnx: CnxInterface,
        codEmpresa: number,
        codCierreContable: number
    ) {

        const [datosMes] = await new ConCierreContableComponent().getByCod(
            cnx,
            codEmpresa,
            codCierreContable
        );

        const fecDesde = `${datosMes.anoCierre}-${datosMes.mesCierre}-01`;
        const fecha = new Date(fecDesde);
        fecha.setMonth(fecha.getMonth() + 1);
        fecha.setDate(0);

        const fecHasta = `${datosMes.anoCierre}-${datosMes.mesCierre}-${fecha.getDate()}`;

        const [dtsMayo] = await new ConAsientoContableCabComponent().getTotalMayorizados(
            cnx,
            codEmpresa,
            fecDesde,
            fecHasta
        );
        
        const [dtsAsientos] = await new ConAsientoContableCabComponent().getTotalAsientos(
            cnx,
            codEmpresa,
            fecDesde,
            fecHasta
        );

        if(dtsMayo.total == dtsAsientos.total){
            console.log("Todos los registros se encuentran mayorizados")
            return true;
        }
        const objCondiciones: ConCabMayorizacionObjCondInterface  = {
            codEmpresa,
            anio: datosMes.anoCierre,
            fecDesde,
            fecHasta,
            mes: datosMes.mesCierre
        } 
        await new ConCabMayorizacionComponent().mayorizacion(
            cnx,
            objCondiciones
        );

        return true;
                
    }

    async desMayorizar(
        cnx: CnxInterface,
        codEmpresa: number,
        codCierreContable: number
    ) {

        const [datosMes] = await new ConCierreContableComponent().getByCod(
            cnx,
            codEmpresa,
            codCierreContable
        );

        const fecDesde = `${datosMes.anoCierre}-${datosMes.mesCierre}-01`;
        const fecha = new Date(fecDesde);
        fecha.setMonth(fecha.getMonth() + 1);
        fecha.setDate(0);

        const fecHasta = `${datosMes.anoCierre}-02-${fecha.getDate()}`;

        const [dtsMayo] = await new ConAsientoContableCabComponent().getTotalMayorizados(
            cnx,
            codEmpresa,
            fecDesde,
            fecHasta
        );
        
        if(dtsMayo.total == 0){
            return true;
        }
        const objCondiciones: ConCabMayorizacionObjCondInterface  = {
            codEmpresa,
            anio: datosMes.anoCierre,
            fecDesde,
            fecHasta,
            mes: datosMes.mesCierre
        } 
        await new ConCabMayorizacionComponent().desMayorizacion(
            cnx,
            objCondiciones
        );

        return true;
                
    }
    
}