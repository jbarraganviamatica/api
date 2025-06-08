import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { NO_EXISTE_REGISTRO, NO_TIENE_DETALLE } from '../../../globals/seguridad/mensajes';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { EntityManager } from 'typeorm';
import BanConciliacionDetComponent from '../conciliacion-bancaria-det/component';
import BanConciliacionCabComponent from './component';
import { NO_APERTURA_CONCILIACION, NO_CONCILIA_BANCO } from '../../../globals/bancos/mensajes';
import { 
    BanConciliacionDetClavesInterface, 
    BanConciliacionDetGetAllInterface 
} from '../../../interfaces/financiero/bancos/banConciliacionBancariaDet';
import { 
    BanConciliacionActInterface,
    BanConciliacionClavesInterface, 
    BanConciliacionIngInterface, 
    ChequeGiradoNoCobradoInterface 
} from '../../../interfaces/financiero/bancos/banConciliacionBancariaCab';
import { EstadoConciliacionEnum } from '../../../enum/conTipoMovimientoEnum';

export default class BanConciliacionCabController implements ControllerInterface {
    
    /**
     * @description Listado conciliacion bancaria por filtros
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx                       = req.conn;
            const payload                   = req.query;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);
            
            return new BanConciliacionCabComponent().getAll(
                cnx, 
                filtros, 
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listado conciliaciones por codCabConciliacion
     * @param req 
     * @returns CajBankCabConciliacionModel
    */
    async getByCod(req: Request) {
        try {
            const cnx                   = req.conn;
            const codEmpresa            = Number(req.params.codEmpresa);
            const codCabConciliacion    = Number(req.params.codCabConciliacion);
            
            const [datosConciliacion] = await new BanConciliacionCabComponent().getByCod(
                cnx, 
                codEmpresa, 
                codCabConciliacion
            );

            if (!datosConciliacion)
                throw new Error(NO_EXISTE_REGISTRO('plantilla de asiento'));
            return datosConciliacion;
        }
        catch (error) {
            throw error;
        }
    }

    /**
     * @description Obtiene la cantidad y el monto total de cheques girados no cobrados
     * @param req 
     * @returns object
    */ 
    async getChequesGiradoNoCobrado(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const objFiltros        = req.query as unknown as ChequeGiradoNoCobradoInterface;

            const [datosChequesGirados] = await new BanConciliacionCabComponent().getChequesGiradoNoCobrado(cnx, objFiltros);
            return datosChequesGirados;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Devuelve la fecha de corte de la ultima conciliacion
     * @param req 
     * @returns object
    */ 
    async getFechaCorteAnt(req: Request){
        try {
            const cnx = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);
            const codMaestroBancos = Number(req.params.codMaestroBancos);

            const [datosFecAnt] = await new BanConciliacionCabComponent().getFechaCorteAnt(cnx, codEmpresa, codMaestroBancos);

            if(!datosFecAnt)
                throw new Error(NO_EXISTE_REGISTRO('fec. corte anterior'));
            
            return datosFecAnt;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Devuelve el saldo de la ultima conciliacion
     * @param req 
     * @returns object
    */ 
    async getSaldoUltConciliacion(req: Request){
        try {
            const cnx = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);
            const codMaestroBancos = Number(req.params.codMaestroBancos);

            const [datosSaldoUlt] = await new BanConciliacionCabComponent().getSaldoUltConciliacion(cnx, codEmpresa, codMaestroBancos);

            if(!datosSaldoUlt)
                throw new Error(NO_EXISTE_REGISTRO('saldo ultima conciliacion'));

            return datosSaldoUlt;
        } catch (error) {
            throw error; 
        }
    }

    /**
     * @description Ingresa conciliacion y detalle
     * @param req 
     * @returns object
    */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        const {
            cabecera,
            arrObjIngDetMovCheck
        } = req.body as BanConciliacionIngInterface;

        const { codEmpresa } = cabecera;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                if(arrObjIngDetMovCheck.length === 0)
                    throw new Error(NO_TIENE_DETALLE('arrObjIngDetMovCheck'));
                
                const codCabConciliacion = await new BanConciliacionCabComponent().insert(cnxTran, cabecera);

                const objPlantillaCabClaves: BanConciliacionClavesInterface = {
                    codEmpresa,
                    codCabConciliacion
                };

                await this.insertArrObjDetMov(
                    cnxTran,
                    objPlantillaCabClaves,
                    arrObjIngDetMovCheck
                );

                const arrConciliacion = await new BanConciliacionCabComponent().getConciliacionPreliminar(cnx, codEmpresa, codCabConciliacion);
                let arrConciliacionPreliminar = arrConciliacion.filter((elem) => elem.estado === EstadoConciliacionEnum.Preliminar);

                if(arrConciliacionPreliminar.length > 0)
                    throw new Error(NO_CONCILIA_BANCO);

                return {
                    codCabConciliacion
                };
                
            } catch (error) {
                throw error;
            }
        }); 
    }

    private async insertArrObjDetMov(
        cnx: CnxInterface,
        objPlantillaCabClaves: BanConciliacionClavesInterface,
        arrObjIngDetMovCheck: BanConciliacionDetGetAllInterface[]
    ) {
        try {
            const banConciliacionDetComponent = new BanConciliacionDetComponent();

            const { codEmpresa, codCabConciliacion } = objPlantillaCabClaves;

            const [ datoSecuencia ] = await banConciliacionDetComponent.getMaxCodCabConciliacion(
                cnx,
                codEmpresa,
                codCabConciliacion
            );

            let codDetConciliacion = 1;

            if(datoSecuencia.codDetConciliacion)
                codDetConciliacion = datoSecuencia.codDetConciliacion + 1;

            for(const detalleConciliacion of arrObjIngDetMovCheck) {
                detalleConciliacion.codEmpresa          = codEmpresa;
                detalleConciliacion.codCabConciliacion  = codCabConciliacion;
                detalleConciliacion.codDetConciliacion  = codDetConciliacion;

                await banConciliacionDetComponent.insert(cnx, detalleConciliacion);                
                codDetConciliacion++;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Finaliza la conciliacion (boton finalizar)
     * @param req 
     * @returns object
    */
    async finalizarConciliacion(req: Request) {
        try {
            const cnx: CnxInterface     = req.conn;
            const codEmpresa            = Number(req.params.codEmpresa);
            const codCabConciliacion    = Number(req.params.codCabConciliacion);

            const arrConciliacion = await new BanConciliacionCabComponent().getConciliacionPreliminar(cnx, codEmpresa, codCabConciliacion);

            let arrConciliacionPreliminar = arrConciliacion.filter((elem) => elem.estado === EstadoConciliacionEnum.Preliminar);

            if(arrConciliacionPreliminar.length > 0)
                throw new Error(NO_CONCILIA_BANCO);

            return new BanConciliacionCabComponent().finalizarConciliacion(
                cnx,
                codEmpresa,
                codCabConciliacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Apertura la conciliacion (boton aperturar)
     * @param req 
     * @returns object
    */
    async aperturarConciliacion(req: Request) {
        try {
            const cnx: CnxInterface     = req.conn;
            const codEmpresa            = Number(req.params.codEmpresa);
            const codCabConciliacion    = Number(req.params.codCabConciliacion);

            const [verificaConciliacion] = await new BanConciliacionCabComponent().getByCod(cnx, codEmpresa, codCabConciliacion);
            const [arrConciliacion] = await new BanConciliacionCabComponent().getUltimoRegistro(cnx, codEmpresa);

            const ultConciliacion = Number(arrConciliacion.codigo);

            if(!verificaConciliacion)
                throw new Error(NO_EXISTE_REGISTRO('conciliacion'));

            if(codCabConciliacion < ultConciliacion)
                throw new Error(NO_APERTURA_CONCILIACION);
            
            return new BanConciliacionCabComponent().aperturarConciliacion(
                cnx,
                codEmpresa,
                codCabConciliacion
            );
                
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Actualiza conciliacion cab e ingresa/elimina det 
     * @param req 
     * @returns object
    */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso: conn
                };

                const codEmpresa            = Number(req.params.codEmpresa);
                const codCabConciliacion    = Number(req.params.codCabConciliacion);

                const {
                    cabecera,
                    arrObjIngDetMovCheck,
                    arrObjElimDetMovCheck
                } = req.body as BanConciliacionActInterface;

                await new BanConciliacionCabComponent().update(
                    cnxTran,
                    codEmpresa,
                    codCabConciliacion,
                    cabecera
                );

                const objPlantillaCabClaves: BanConciliacionClavesInterface = {
                    codEmpresa,
                    codCabConciliacion
                };

                if(arrObjElimDetMovCheck.length > 0)
                    await this.hardDeleteDetalle(
                        cnxTran,
                        objPlantillaCabClaves,
                        arrObjElimDetMovCheck
                    );

                if(arrObjIngDetMovCheck.length > 0)
                    await this.insertArrObjDetMov(
                        cnxTran,
                        objPlantillaCabClaves,
                        arrObjIngDetMovCheck
                    );

                return {
                    codCabConciliacion
                };

            } catch (error) {
                throw error;
            }
        })
    }

    private async hardDeleteDetalle(
        cnx: CnxInterface,
        objPlantillaCabClaves: BanConciliacionClavesInterface,
        arrDetPlantilla: number[]
    ) {
        try {
            const banConciliacionDetComponent = new BanConciliacionDetComponent();

            for(const codDetConciliacion of arrDetPlantilla) {
                const objCondiciones: BanConciliacionDetClavesInterface = {
                    ...objPlantillaCabClaves,
                    codDetConciliacion
                };

                await banConciliacionDetComponent.hardDelete(cnx, objCondiciones);
            }

            return true;
        } catch (error) {
            throw error;
        }
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
}
