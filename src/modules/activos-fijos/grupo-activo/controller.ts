import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { 
    AfiGrupoActivoActualizarInterface, 
    AfiGrupoActivoGetAllInterface,
    AfiGrupoActivoIngresarInterface, 
    AfiGrupoActivoProcesoInterface
} from '../../../interfaces/financiero/activos-fijos/afiGrupoActivo.interface';
import { NO_EXISTE_LISTADO, NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiGrupoActivoComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from "typeorm";
import { AfiGrupoCaracteristicaIngresarInterface } from "../../../interfaces/financiero/activos-fijos/afiGrupoCaracteristica.interface";
import AfiGrupoCaracteristicaComponent from "../grupo-caracteristica/component";

export default class AfiGrupoActivoController implements ControllerInterface {
    
   /**
     * @description Lista grupo activo por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiGrupoActivoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiGrupoActivoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista grupo activo por cod grupo activo
     * @param req
     * @returns object
     */
     async getByCodGrupoActivo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codGrupoActivo         = Number(req.params.codGrupoActivo);

            const [ datosGrupoActivo ] = await new AfiGrupoActivoComponent().getByCodGrupoActivo(
                cnx,
                codEmpresa,
                codGrupoActivo
            );

            if(!datosGrupoActivo)
                throw new Error(NO_EXISTE_REGISTRO('grupo activo'));
                
            return datosGrupoActivo;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso grupo activo
     * @param req 
     * @returns object
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const body = req.body as AfiGrupoActivoIngresarInterface;
                const {
                    codEmpresa,
                    codTipoDepreciacion,
                    arrObjIngGrupoCaracteristica,
                    abreviacion,
                    anioVidaUtil,
                    codCuentaDadodebaja,
                    codCuentaDepreciacion,
                    codCuentaGasto,
                    descripcion,
                    estGrupoActivo,
                    nomGrupoActivo,
                    porcDepreciacion,
                    codTipoActivo
                } = body;
               
                const grupoActivo: AfiGrupoActivoProcesoInterface = {
                    codTipoDepreciacion,
                    codEmpresa,
                    abreviacion,
                    anioVidaUtil,
                    codCuentaDadodebaja,
                    codCuentaDepreciacion,
                    codCuentaGasto,
                    codTipoActivo,
                    descripcion,
                    estGrupoActivo,
                    nomGrupoActivo,
                    porcDepreciacion,
                };

                const codGrupoActivo = await new AfiGrupoActivoComponent().insert(
                    cnxTran,
                    grupoActivo
                )

                await this.insertArrObjGrupoCaracteristica(
                    cnxTran,
                    arrObjIngGrupoCaracteristica,
                    codEmpresa,
                    codGrupoActivo,
                );

                return {
                    codGrupoActivo
                };
    
            } catch (error) {
                throw error;
            }

        });
    }

    /**
    * @description Combo de grupo activo
    * @param req
    * @returns array
    */
     async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);

            const datosCombo =  await new AfiGrupoActivoComponent().getCombo(
                cnx,
                codEmpresa
            );

            if( datosCombo.length === 0)
                throw new Error(NO_EXISTE_LISTADO('grupo activo'))

            return datosCombo;
        } catch (error) {
          throw error;
        }
    }
    
    /**
     * @description Actualiza grupo activo
     * @param req 
     * @returns object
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
                const codGrupoActivo = Number(req.params.codGrupoActivo);

                const body = req.body as AfiGrupoActivoActualizarInterface;
                const {
                    codTipoDepreciacion,
                    arrElimCodSecuenciaCont,
                    arrObjIngGrupoCaracteristica,
                    abreviacion,
                    anioVidaUtil,
                    codCuentaDadodebaja,
                    codCuentaDepreciacion,
                    codCuentaGasto,
                    codTipoActivo,
                    descripcion,
                    estGrupoActivo,
                    nomGrupoActivo,
                    porcDepreciacion,
                } = body;

                const grupoActivo: AfiGrupoActivoProcesoInterface = {
                    codTipoDepreciacion,
                    abreviacion,
                    anioVidaUtil,
                    codCuentaDadodebaja,
                    codCuentaDepreciacion,
                    codCuentaGasto,
                    codTipoActivo,
                    descripcion,
                    estGrupoActivo,
                    nomGrupoActivo,
                    porcDepreciacion,
                };
                
                await new AfiGrupoActivoComponent().update(
                    cnxTran,
                    codEmpresa,
                    codGrupoActivo,
                    grupoActivo
                )

                if(arrObjIngGrupoCaracteristica.length > 0 ){
                    await this.insertArrObjGrupoCaracteristica(
                        cnxTran,
                        arrObjIngGrupoCaracteristica,
                        codEmpresa,
                        codGrupoActivo
                    );
                }

                if(arrElimCodSecuenciaCont.length > 0 ){
                    await this.deleteArrObjGrupoCaracteristica(
                        cnxTran,
                        arrElimCodSecuenciaCont,
                        codEmpresa,
                        codGrupoActivo
                    );
                }

                return {
                    codGrupoActivo
                };
    
            } catch (error) {
                throw error;
            }

        });
    }

    private async insertArrObjGrupoCaracteristica(
        cnx: CnxInterface,
        arrIngGrupoCaracteristica: AfiGrupoCaracteristicaIngresarInterface[],
        codEmpresa: number,
        codGrupo: number,
    ) {
        try {
            const afiGrupoCaracteristicaComponent = new AfiGrupoCaracteristicaComponent();

            for(const grupoCaracteristica of arrIngGrupoCaracteristica) { 
                grupoCaracteristica.codEmpresa = codEmpresa;
                grupoCaracteristica.codGrupo = codGrupo;
                await afiGrupoCaracteristicaComponent.insert(
                    cnx,
                    grupoCaracteristica,
                ); 
            }

            return codEmpresa;

        } catch (error) {
            throw error;
        }
    }

    private async deleteArrObjGrupoCaracteristica(
        cnx: CnxInterface,
        arrElimGrupoCaracteristica: number[],
        codEmpresa: number,
        codGrupo: number,
    ) {
        try {
            const afiGrupoCaracteristicaComponent = new AfiGrupoCaracteristicaComponent();
           
            for(const grupoCaracteristica of arrElimGrupoCaracteristica) { 
                await afiGrupoCaracteristicaComponent.hardDelete(
                    cnx,
                    codEmpresa,
                    codGrupo,
                    grupoCaracteristica
                ); 
            }

            return codEmpresa;

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Elimina grupo activo (forma logica)
     * @param req
     * @returns object
     */
     async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codGrupoActivo   = Number(req.params.codGrupoActivo);
        
        return new AfiGrupoActivoComponent().delete(
            cnx,
            codEmpresa,
            codGrupoActivo,
        );
    }
    
}