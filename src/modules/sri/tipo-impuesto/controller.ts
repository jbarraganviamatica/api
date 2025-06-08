import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { SriTipoImpuestoGetAllInterface, SriTipoImpuestoIngresarInterface } from '../../../interfaces/financiero/sri/sriTipoImpuesto.interface ';
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import SriTipoImpuestoComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from "typeorm";
import { YA_EXISTE_UN_REGISTRO_MISMO_NOMBRE } from "../../../globals/sri/mensajes";

export default class SriTipoImpuestoController implements ControllerInterface {
    
   /**
     * @description Lista tipo impuesto por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as SriTipoImpuestoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new SriTipoImpuestoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista tipo impuesto por cod tipo impuesto
     * @param req
     * @returns object
     */
     async getByCodTipoImpuesto(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codTipoImpuesto         = Number(req.params.codTipoImpuesto);

            const [ datosCentroCosto ] = await new SriTipoImpuestoComponent().getByCodTipoImpuesto(
                cnx,
                codEmpresa,
                codTipoImpuesto
            );

            if(!datosCentroCosto)
                throw new Error(NO_EXISTE_REGISTRO('tipo impuesto'));
                
            return datosCentroCosto;
        } catch (error) {
            throw error;
        }
    }

    /**
    * @description Combo de tipo impuesto
    * @param req
    * @returns array
    */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);

            return new SriTipoImpuestoComponent().getCombo(
                cnx,
                codEmpresa
            );
        } catch (error) {
          throw error;
        }
    }

    /**
     * @description Ingreso tipo impuesto
     * @param req 
     * @returns codTipoImpuesto
     */
     insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const tipoImpuesto = req.body as SriTipoImpuestoIngresarInterface;

                const {
                    codEmpresa,
                    descripcionTipoImp
                } = tipoImpuesto;

                const [dtsImpuesto] = await new SriTipoImpuestoComponent().getByDescripcion(
                    cnxTran,
                    codEmpresa,
                    descripcionTipoImp
                );

                if(dtsImpuesto)
                    throw new Error(YA_EXISTE_UN_REGISTRO_MISMO_NOMBRE);
                 
                const res = await new SriTipoImpuestoComponent().insert(
                    cnxTran,
                    tipoImpuesto
                )
               
                return {
                    codTipoImpuesto: res.codTipoImpuesto
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    /**
     * @description Actualiza tipo impuesto
     * @param req 
     * @returns codTipoImpuesto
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
                const codTipoImpuesto = Number(req.params.codTipoImpuesto);
                const body       = req.body as SriTipoImpuestoIngresarInterface;

                const {
                    descripcionTipoImp
                } = body;

                const [dtsImpuesto] = await new SriTipoImpuestoComponent().getByDescripcion(
                    cnxTran,
                    codEmpresa,
                    descripcionTipoImp
                );

                if(dtsImpuesto && dtsImpuesto.codigo != codTipoImpuesto)
                    throw new Error(YA_EXISTE_UN_REGISTRO_MISMO_NOMBRE);

                const res = await new SriTipoImpuestoComponent().update(
                    cnx,
                    codEmpresa,
                    codTipoImpuesto,
                    body
                )

                return {
                    codTipoImpuesto: res.codTipoImpuesto
                };

            } catch (error) {
               throw error;
            } 
        });
    }
    
    /**
     * @description Elimina tipo impuesto (forma logica)
     * @param req
     * @returns codTipoImpuesto
     */
     async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codTipoImpuesto   = Number(req.params.codTipoImpuesto);
        
        return new SriTipoImpuestoComponent().delete(
            cnx,
            codEmpresa,
            codTipoImpuesto,
        );
    }
    
}