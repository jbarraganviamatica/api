import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumCatalogoComponent from './component';
import { EntityManager } from 'typeorm';
import { 
    CumSeccionCatalogoArrUpdateInterface, 
    CumSeccionCatalogoInsertInterface, 
    CumSeccionCatalogoProcesoInterface, 
    CumSeccionCatalogoUpdateInterface 
} from '../../../interfaces/financiero/fiduciaria/cumSeccionCatalogo.interface';
import { DESCUADRE_SUMATORIA_PONDERACION } from '../../../globals/fiduciaria/mensajes';
import { CumSeccionCatalogoModel } from '../../../entities/cumSeccionCatalogoModel';

export default class CumSeccionCatalogoController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    /**
     * @description Listar seccion catalogo por cod seccion 
     * @param req 
     * @returns array
     */
    async getAllByCodSeccion(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codSeccion       = Number(req.params.codSeccion);

            return await new CumCatalogoComponent().getAllByCodSeccion(
                cnx,
                codSeccion
            );

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso seccion catalogo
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
                const { codSeccion, arrObjIngSeccionCatalogo } = req.body as CumSeccionCatalogoInsertInterface;
                
                const ponderacionTotal = Math.round(arrObjIngSeccionCatalogo.reduce((inc, data) => inc + data.ponderacion, 0));

                if(ponderacionTotal !== 100)
                    throw new Error(DESCUADRE_SUMATORIA_PONDERACION);

                for(const det of arrObjIngSeccionCatalogo){
                    det.codSeccion = codSeccion;
                    
                    await new CumCatalogoComponent().insert(
                        cnxTran,
                        det
                    );
                }
               
                return {
                    codSeccion
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    /**
     * @description Actualiza Seccion Catalogo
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

                const codSeccion = Number(req.params.codSeccion);

                const body       = req.body as CumSeccionCatalogoUpdateInterface;
                const {
                  arrObjIngSeccionCatalogo,
                  arrObjActSeccionCatalogo,
                  arrObjEliSeccionCatalogo,
                } = body;

                if(arrObjIngSeccionCatalogo.length > 0)
                    await this.insertArrObjIngSeccionCatalogo(
                        cnxTran,
                        codSeccion,
                        arrObjIngSeccionCatalogo
                    );

                if(arrObjActSeccionCatalogo.length > 0)
                    await this.updateArrObjActSeccionCatalogo(
                        cnxTran,
                        codSeccion,
                        arrObjActSeccionCatalogo
                    );

                if(arrObjEliSeccionCatalogo.length > 0)
                    await this.deleteArrObjEliSeccionCatalogo(
                        cnxTran,
                        arrObjEliSeccionCatalogo
                    );

                const arrLastCamb = await conn.find(CumSeccionCatalogoModel, {
                    where: { codSeccion },
                });
                
                const ponderacionTotal = Math.round(arrLastCamb.reduce((inc, data) => inc + data.ponderacion, 0));
               
                if(ponderacionTotal !== 100)
                    throw new Error(DESCUADRE_SUMATORIA_PONDERACION);
                
                return {
                    codSeccion
                };

            } catch (error) {
               throw error;
            } 
        });
    }
        
    private async insertArrObjIngSeccionCatalogo(
        cnx: CnxInterface,
        codSeccion: number,
        arrObjIngSeccionCatalogo: CumSeccionCatalogoProcesoInterface []
    ){
        try {
            for(const det of arrObjIngSeccionCatalogo){
                det.codSeccion = codSeccion;
                        
                await new CumCatalogoComponent().insert(
                    cnx,
                    det
                );
            }

            return true;

        } catch (error) {
            throw new Error(error);
        }
    }

    private async updateArrObjActSeccionCatalogo(
        cnx: CnxInterface,
        codSeccion: number,
        arrObjActSeccionCatalogo: CumSeccionCatalogoArrUpdateInterface []
    ){
        try {
            for (const det of arrObjActSeccionCatalogo) {
                det.codSeccion = codSeccion;

                await new CumCatalogoComponent().updateBySeccionCatalogo(
                    cnx,
                    det.secSeccionCatalogo,
                    det
                );
            }

            return true;
            
        } catch (error) {
            throw new Error(error);
        }
    }

    private async deleteArrObjEliSeccionCatalogo(
        cnx: CnxInterface,
        arrObjEliSeccionCatalogo: number []
    ){
        try {
            for (const secSeccionCatalogo of arrObjEliSeccionCatalogo) {
                await new CumCatalogoComponent().hardDelete(
                    cnx,
                    secSeccionCatalogo
                );
            }

            return true;
            
        } catch (error) {
            throw new Error(error);
        }
    }


    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
}