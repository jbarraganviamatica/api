import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import SriCuentaImpuestoComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { 
    SriCuentaImpuestoAjusteTempInterface, 
    SriCuentaImpuestoGetAllInterface, 
    SriCuentaImpuestoIngresarInterface 
} from '../../../interfaces/financiero/sri/sriCuentaImpuesto.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import ConfHistoricoIvaComponent from '../../configuracion/historico-iva/component';
import { ConfHistoricoIvaProcesoInterface } from '../../../interfaces/configuracion/confHistoricoIva.interface';
import { getFechaActualHelper } from '../../../helpers/fechasHelper';
import { SriCuentaImpuestoModel } from '../../../entities/sriCuentaImpuestoModel';
import { ConfHistoricoIvaModel } from '../../../entities/confHistoricoIvaModel';

export default class SriCuentaImpuestoController implements ControllerInterface {
    
    /**
     * @description Lista Cuenta Impuesto por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as SriCuentaImpuestoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new SriCuentaImpuestoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar cuenta impuesto por cod impuesto 
     * @param req 
     * @returns object
     */
    async getByCodImpuesto(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codImpuesto       = Number(req.params.codImpuesto);

            const [ datosCuentaImpuesto ] = await new SriCuentaImpuestoComponent().getByCodImpuesto(
                cnx,
                codEmpresa,
                codImpuesto
            );

            if (!datosCuentaImpuesto)
                throw new Error(NO_EXISTE_REGISTRO('cuenta impuesto'));
                
            return datosCuentaImpuesto;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete cuenta impuesto
     * @param req 
     * @returns arrayy
    */
    async getAutocomplete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return new SriCuentaImpuestoComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista cuenta impuesto by tipo
     * @param req 
     * @returns arrayy
    */
    async getComboByTipo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const tipoImpuesto      = String(req.params.tipoImpuesto);

            return new SriCuentaImpuestoComponent().getComboByTipo(cnx, codEmpresa, tipoImpuesto);

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Ingreso Cuenta impuesto
     * @param req 
     * @returns codImpuesto
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const impuesto = req.body as SriCuentaImpuestoIngresarInterface;
                 
                const { codImpuesto } = await new SriCuentaImpuestoComponent().insert(
                    cnxTran,
                    impuesto
                )

                const payload: ConfHistoricoIvaProcesoInterface = {
                    codHistoricoIva: null,
                    codImpuesto,
                    estado: 'A',
                    fechaDesde: getFechaActualHelper(),
                    fechaHasta: '9999-12-31',
                    porcentajeIva: Number(impuesto.porcentaje)
                }

                await new ConfHistoricoIvaComponent().insert(
                    cnxTran,
                    payload
                )
               
                return {
                    codImpuesto
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    /**
     * @description Actualiza Cuenta Impuesto
     * ingreas historico iva
     * @param req 
     * @returns codImpuesto
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa = Number(req.params.codEmpresa);
                const codImpuesto = Number(req.params.codImpuesto);
                const body       = req.body as SriCuentaImpuestoIngresarInterface;
                const { porcentaje } = body;
                
                const [ impuesto ] = await new SriCuentaImpuestoComponent().getByCodImpuesto(
                    cnxTran,
                    codEmpresa,
                    codImpuesto,
                );

                if(impuesto?.porcentaje !== porcentaje){

                    const [ historico ] = await new ConfHistoricoIvaComponent().getByCodImpuestoLast(
                        cnxTran,
                        codImpuesto
                    );

                    const confHistoricoIvaModel = new ConfHistoricoIvaModel;
                    confHistoricoIvaModel.estado = 'I';

                    await new ConfHistoricoIvaComponent().updateBasico(
                        cnxTran,
                        historico?.codHistoricoIva,
                        confHistoricoIvaModel
                    );

                    const payload: ConfHistoricoIvaProcesoInterface = {
                        codHistoricoIva: null,
                        codImpuesto,
                        estado: 'A',
                        fechaDesde: getFechaActualHelper(),
                        fechaHasta: '9999-12-31',
                        porcentajeIva: Number(porcentaje)
                    };

                    await new ConfHistoricoIvaComponent().insert(
                        cnxTran,
                        payload
                    );
                }

                await new SriCuentaImpuestoComponent().update(
                    cnxTran,
                    codEmpresa,
                    codImpuesto,
                    body
                );

                return {
                    codImpuesto
                };

            } catch (error) {
               throw error;
            } 
        });
    }

    /**
     * @description Actuliza cuenta impuesto
     * ingresa historico iva
     * @param req 
     * @returns codImpuesto
     */
    ajusteTemporal(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa = Number(req.params.codEmpresa);
                const codImpuesto = Number(req.params.codImpuesto);
                
                const { 
                    fechaDesde, 
                    fechaHasta, 
                    porcentajeIva 
                } = req.body as SriCuentaImpuestoAjusteTempInterface;

                const sriCuentaImpuestoModel = new SriCuentaImpuestoModel();
                sriCuentaImpuestoModel.ajusteTemporal = 'T';

                await new SriCuentaImpuestoComponent().update(
                    cnxTran,
                    codEmpresa,
                    codImpuesto,
                    sriCuentaImpuestoModel
                );

                const payload: ConfHistoricoIvaProcesoInterface = {
                    codHistoricoIva: null,
                    codImpuesto,
                    estado: 'A',
                    fechaDesde,
                    fechaHasta,
                    porcentajeIva,
                    ajusteTemporal: 'T'
                };

                await new ConfHistoricoIvaComponent().insert(
                    cnxTran,
                    payload
                );
               
                return {
                    codImpuesto
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
}