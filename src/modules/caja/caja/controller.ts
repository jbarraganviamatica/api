import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CajaBankCajaComponent from './component';
import { NO_EXISTE_LISTADO, NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { 
    CajBankCajaGetAllInterface, 
    CajBankCajaGetAutocompleteTiposInterface, 
    CajBankCajaProcesoInterface
} from "../../../interfaces/financiero/caja/cajBankCaja.interface";
import { getPaginacionYFiltrosHelper } from "../../../helpers/paginacionHelper";
import { EntityManager } from "typeorm";
import { NOMBRE_DE_CAJA_EN_USO } from "../../../globals/caja/mensajes";

export default class CajBankCajaController implements ControllerInterface {

    /**
     * @description Lista caja por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CajBankCajaGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CajaBankCajaComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar caja por cod caja
     * @param req 
     * @returns object
     */
    async getByCodCaja(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCaja           = Number(req.params.codCaja);

            let [ datosCaja ] = await new CajaBankCajaComponent().getByCodCaja(
                cnx,
                codEmpresa,
                codCaja
            );

            if (!datosCaja)
                throw new Error(NO_EXISTE_REGISTRO('caja'));
            
            return datosCaja;
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Listar caja por cod cajero
     * @param req 
     * @returns object
     */
    async getByCodCajero(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCajero         = Number(req.params.codCajero);

            let [ datosCaja ] = await new CajaBankCajaComponent().getByCodCajero(
                cnx,
                codEmpresa,
                codCajero
            );

            if (!datosCaja)
                datosCaja = null;

            return datosCaja;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso caja
     * @param req 
     * @returns object
     */
    async insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const body = req.body as CajBankCajaProcesoInterface;

                const [datos] = await new CajaBankCajaComponent().getByNomCaja(
                    cnxTran,
                    body.codEmpresa,
                    body.nomCaja
                );

                if(datos)
                    throw new Error(NOMBRE_DE_CAJA_EN_USO);
                
                const codCaja = await new CajaBankCajaComponent().insert(
                    cnxTran,
                    body
                )

                return {
                    codCaja
                };

            } catch (error) {
                throw error;
            }
        });
    }

    /**
     * @description Actualiza caja
     * @param req 
     * @returns object
     */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const codEmpresa = Number(req.params.codEmpresa);
                const codCaja = Number(req.params.codCaja);

                const body = req.body as CajBankCajaProcesoInterface;

                const cajaBankCajaComponent = new CajaBankCajaComponent();

                const [datosCaja] = await cajaBankCajaComponent.getByCodCaja(
                    cnxTran,
                    codEmpresa,
                    codCaja
                );

                if(!datosCaja)
                    throw new Error(NO_EXISTE_REGISTRO('caja'));

                if(datosCaja.nomCaja != body.nomCaja){
                    const [datos] = await cajaBankCajaComponent.getByNomCaja(
                        cnxTran,
                        codEmpresa,
                        body.nomCaja
                    );
    
                    if(datos)
                        throw new Error(NOMBRE_DE_CAJA_EN_USO);
                }

                await cajaBankCajaComponent.update(
                    cnxTran,
                    codEmpresa,
                    codCaja,
                    body
                )

                return {
                    codCaja
                };

            } catch (error) {
                throw error;
            }
        });
    }

    /**
     * @description Elimina caja
     * @param req 
     * @returns object
     */
    async delete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);
            const codCaja = Number(req.params.codCaja);

            await new CajaBankCajaComponent().delete(
                cnx,
                codEmpresa,
                codCaja,
            )

            return {
                codCaja
            };

        } catch (error) {
            throw error;
        }
    }
    
    /**
    * @description Combo de caj bank caja
    * @param req
    * @returns array
    */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);
            const tipoCaja = req.params.tipoCaja;

            const datosCombo = await new CajaBankCajaComponent().getCombo(
                cnx,
                codEmpresa,
                tipoCaja
            );

            if( datosCombo.length === 0)
                throw new Error(NO_EXISTE_LISTADO('caj Rubros'))

            return datosCombo;

        } catch (error) {
          throw error;
        }
    }

     /**
     * @description Autocomplete caj bank rubros
     * @param req 
     * @returns array
    */
      async getAutocompleteRubro(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return new CajaBankCajaComponent().getAutocompleteRubro(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista cajas por filtros
     * @param req 
     * @returns array
     */
    async getAutocompleteTipoCajaAndTipoUsuario(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CajBankCajaGetAutocompleteTiposInterface;

            return new CajaBankCajaComponent().getAutocompleteTipoCajaAndTipoUsuario(cnx, payload);
        } catch (error) {
            throw error;
        }
    }

}