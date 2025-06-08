import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { SriTipoRetencionGetAllInterface, SriTipoRetencionIngresarInterface } from '../../../interfaces/financiero/sri/sriTipoRetencion.interface';
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import SriTipoRetencionComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from "typeorm";
import { YA_EXISTE_UN_REGISTRO_MISMO_ABREVIACION, YA_EXISTE_UN_REGISTRO_MISMO_NOMBRE } from "../../../globals/sri/mensajes";

export default class SriTipoRetencionController implements ControllerInterface {
    
   /**
     * @description Lista tipo retencion por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as SriTipoRetencionGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new SriTipoRetencionComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista tipo retencion por cod tipo retencion
     * @param req
     * @returns object
     */
     async getByCodTipoRetencion(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codTipoRetencion         = Number(req.params.codTipoRetencion);

            const [ datosCentroCosto ] = await new SriTipoRetencionComponent().getByCodTipoRetencion(
                cnx,
                codEmpresa,
                codTipoRetencion
            );

            if(!datosCentroCosto)
                throw new Error(NO_EXISTE_REGISTRO('tipo retencion'));
                
            return datosCentroCosto;
        } catch (error) {
            throw error;
        }
    }

    /**
    * @description Combo de tipo retencion
    * @param req
    * @returns array
    */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);

            return new SriTipoRetencionComponent().getCombo(
                cnx,
                codEmpresa
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso tipo Retencion
     * @param req 
     * @returns codTipoRetencion
     */
     insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const tipoRetencion = req.body as SriTipoRetencionIngresarInterface;

                const {
                    codEmpresa,
                    descripcionTipoRet,
                    abreviacion
                } = tipoRetencion;

                const [dtsRetencion] = await new SriTipoRetencionComponent().getByDescripcion(
                    cnxTran,
                    codEmpresa,
                    descripcionTipoRet
                );

                const [dtsRetencionAbr] = await new SriTipoRetencionComponent().getByAbreviacion(
                    cnxTran,
                    codEmpresa,
                    abreviacion
                );

                if(dtsRetencion)
                    throw new Error(YA_EXISTE_UN_REGISTRO_MISMO_NOMBRE);

                if(dtsRetencionAbr)
                    throw new Error(YA_EXISTE_UN_REGISTRO_MISMO_ABREVIACION);

                const res = await new SriTipoRetencionComponent().insert(
                    cnxTran,
                    tipoRetencion
                );
               
                return {
                    codTipoRetencion: res.codTipoRetencion
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    /**
     * @description Actualiza tipo Retencion
     * @param req 
     * @returns codTipoRetencion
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
                const codTipoRetencion = Number(req.params.codTipoRetencion);
                const body       = req.body as SriTipoRetencionIngresarInterface;

                const {
                    descripcionTipoRet,
                    abreviacion
                } = body;

                const [dtsRetencion] = await new SriTipoRetencionComponent().getByDescripcion(
                    cnxTran,
                    codEmpresa,
                    descripcionTipoRet
                );

                const [dtsRetencionAbr] = await new SriTipoRetencionComponent().getByAbreviacion(
                    cnxTran,
                    codEmpresa,
                    abreviacion
                );
                
                if(dtsRetencion && dtsRetencion.codigo != codTipoRetencion)
                    throw new Error(YA_EXISTE_UN_REGISTRO_MISMO_NOMBRE);

                if(dtsRetencionAbr && dtsRetencionAbr.codigo != codTipoRetencion)
                    throw new Error(YA_EXISTE_UN_REGISTRO_MISMO_ABREVIACION);

                const res = await new SriTipoRetencionComponent().update(
                    cnx,
                    codEmpresa,
                    codTipoRetencion,
                    body
                )

                return {
                    codTipoRetencion: res.codTipoRetencion
                };
            } catch (error) {
               throw error;
            } 
        });
    }
    
    /**
     * @description Elimina tipo Retencion (forma logica)
     * @param req
     * @returns codTipoRetencion
     */
     async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codTipoRetencion   = Number(req.params.codTipoRetencion);
        
        return new SriTipoRetencionComponent().delete(
            cnx,
            codEmpresa,
            codTipoRetencion,
        );
    }
    
}