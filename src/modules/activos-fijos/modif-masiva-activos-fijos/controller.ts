import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import {
    AfiModifMasivaActivosFijosGetAllInterface,
    AfiModifMasivaActivosFijosActMasivaInterface,
    AfiModifMasivaActivosFijosActResponsableInterface,
    AfiModifMasivaActivosFijosCaracteristicaDatoInterface
} from '../../../interfaces/financiero/activos-fijos/afiModifMasivaActivosFijos.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiModifMasivaActivosFijosComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { AfiCaracteristicaDatoIngresarInterface } from "../../../interfaces/financiero/activos-fijos/afiCaracteristicaDato.interface";
import AfiCaracteristicaDatoComponent from "../caracteristica-dato/component";
import AfiActivoFijoComponent from "../activo-fijo/component";
import { AfiActivoFijoModel } from "../../../entities/afiActivoFijoModel";
import { EntityManager } from "typeorm";

export default class AfiModifMasivaActivosFijosController implements ControllerInterface {
    
    /**
     * @description Lista activos fijos (modificacion masiva) por filtros
     * @param req 
     * @returns array
     */
     getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiModifMasivaActivosFijosGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiModifMasivaActivosFijosComponent().getAll(
                cnx,
                filtros,
                paginacion
            );

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Actualiza responsable de forma masiva (activo fijo)
     * @param req 
     * @returns object
     */
     async updateResponsableMasivo(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                     cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const payload       = req.body as AfiModifMasivaActivosFijosActResponsableInterface;
                const {
                    codEmpresa,
                    arrObjActActivoFijo
                } = payload

                if(arrObjActActivoFijo.length > 0){
                    await this.actArrObjActivoFijo(
                        cnxTran,
                        payload,
                    );
                }

                return {
                    codEmpresa
                };

            } catch (error) {
                throw error;
            }
        });
    }

    private async actArrObjActivoFijo(
        cnx: CnxInterface,
        objResponsable: AfiModifMasivaActivosFijosActResponsableInterface,
    ) {
        try {
            const {
                codArea,
                codDepartamento,
                codEmpresa,
                codUsuario,
                arrObjActActivoFijo   
            } = objResponsable

            const afiActivoFijoComponent = new AfiActivoFijoComponent();

            const afiActivoFijoModel = new AfiActivoFijoModel ();
            afiActivoFijoModel.codArea = codArea;
            afiActivoFijoModel.codDepartamento = codDepartamento;
            afiActivoFijoModel.codUsuarioPermiso =  codUsuario;

            for(const codActivoFijo of arrObjActActivoFijo) { 
                await afiActivoFijoComponent.update(
                    cnx,
                    codEmpresa,
                    codActivoFijo,
                    afiActivoFijoModel
                ); 
            }

            return codEmpresa;

        } catch (error) {
            throw error;
        }
    }

     /**
     * @description Actualiza activo fijo y caracteristica dato
     * @param req 
     * @returns object
     */
      async updateMasivo(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const body       = req.body as AfiModifMasivaActivosFijosActMasivaInterface;

                const {
                    codEmpresa,
                    codigoAlterno,
                    estado,
                    serie,
                    arrObjActivoFijo,
                    arrObjIngCaracteristicaDato,
                    arrObjElimCaracteristicaDato
                } = body

                for(let i=0; i< arrObjActivoFijo.length; i++){
                    const afiActivoFijoModel = new AfiActivoFijoModel();
                    if(codigoAlterno)
                        afiActivoFijoModel.codigo = codigoAlterno;
                    if(serie)
                        afiActivoFijoModel.serie = serie;
                    if(estado)
                        afiActivoFijoModel.estActivoFijo = estado;

                    await new AfiActivoFijoComponent().update(
                        cnxTran,
                        codEmpresa,
                        arrObjActivoFijo[i],
                        afiActivoFijoModel
                    )
                }
                if(arrObjIngCaracteristicaDato.length > 0){
                    await this.insertArrObjDato(
                        cnxTran,
                        codEmpresa,
                        arrObjActivoFijo,
                        arrObjIngCaracteristicaDato
                    )
                }

                if(arrObjElimCaracteristicaDato.length > 0){
                    await this.hardDeleteArrObjDato(
                        cnxTran,
                        codEmpresa,
                        arrObjActivoFijo,
                        arrObjElimCaracteristicaDato
                    )
                }

                return {
                    codEmpresa
                };

            } catch (error) {
                throw error;
            }
        })
    }

    public async insertArrObjDato(
        cnx: CnxInterface,
        codEmpresa: number,
        arrObjActivoFijo: number[],
        arrObjIngCaracteristicaDato: AfiModifMasivaActivosFijosCaracteristicaDatoInterface[]
    ) {
        try {
            
            const afiCaracteristicaDatoComponent = new AfiCaracteristicaDatoComponent();

            for(let i= 0; i < arrObjActivoFijo.length; i++) { 
                for(const objCaract of arrObjIngCaracteristicaDato) {

                    const objDato: AfiCaracteristicaDatoIngresarInterface = {
                        codEmpresa,
                        codActivoFijo: arrObjActivoFijo[i],
                        codCaracteristica: objCaract.codCaracteristica,
                        dato: objCaract.dato
                    }
                    
                    await afiCaracteristicaDatoComponent.insert(
                        cnx,
                        objDato
                    ); 
                }
            }

            return codEmpresa;

        } catch (error) {
            throw error;
        }
    }

    private async hardDeleteArrObjDato(
        cnx: CnxInterface,
        codEmpresa: number,
        arrObjActivoFijo: number[],
        arrObjElimCaracteristicaDato: number[]
    ) {
        try {
            
            const afiCaracteristicaDatoComponent = new AfiCaracteristicaDatoComponent();

            for(let i= 0; i < arrObjActivoFijo.length; i++) { 
                for(const codCaracteristica of arrObjElimCaracteristicaDato) {
                    
                    await afiCaracteristicaDatoComponent.hardDelete(
                        cnx,
                        codEmpresa,
                        arrObjActivoFijo[i],
                        codCaracteristica,
                    ); 
                }
            }

            return true;

        } catch (error) {
            throw error;
        }
    }

    insert(req: Request) {
        throw new Error("Method not implemented.");
    }

    update(req: Request) {
        throw new Error("Method not implemented.");
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }
    
}