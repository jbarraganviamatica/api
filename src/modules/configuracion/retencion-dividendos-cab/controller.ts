import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    ConfCabRetencionDividendosProcesoInterface, 
    ConfRetencionDividendosGetAllInterface, 
    ConfRetencionDividendosInsertInterface, 
    ConfRetencionDividendosUpdateInterface
} from '../../../interfaces/configuracion/confRetencionDividendosCab.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import ConfRetencionDividendosCabComponent from './component'
import { EntityManager } from 'typeorm';
import { 
    ConfDetRetencionDividendosClavesInterface, 
    ConfDetRetenionDividendosProcesoInterface 
} from '../../../interfaces/configuracion/confRetencionDividendosDet.interface';
import ConfRetencionDividendosDetComponent from '../retencion-dividendos-det/component';
import { FRACCION_IMPUESTO_RENTA_REGISTRADA } from '../../../globals/configuracion/mensajes';

export default class ConfRetencionDividendosCabController implements ControllerInterface {
    
     /**
     * @description Lista fraccion retencion dividendo por filtros
     * @param req 
     * @returns array
     */
     getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConfRetencionDividendosGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new ConfRetencionDividendosCabComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
            
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Ingreso de fraccion retencion dividendo cab y det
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

                const body = req.body as ConfRetencionDividendosInsertInterface;

                const {
                    anio,
                    codEmpresa,
                    arrIngDividendos
                } = body;

                const [datosRet] = await new ConfRetencionDividendosCabComponent().getByCodAnio(
                    cnxTran,
                    codEmpresa,
                    anio
                )

                if(datosRet)
                    throw new Error(FRACCION_IMPUESTO_RENTA_REGISTRADA);

                const cabRetDividendo:ConfCabRetencionDividendosProcesoInterface ={
                    codEmpresa,
                    anio,
                }

                const codFraccionRetDiv = await new ConfRetencionDividendosCabComponent().insert(
                    cnxTran,
                    cabRetDividendo
                )

                await this.insertArrDetFraccionDividendo(
                    cnxTran,
                    codEmpresa,
                    codFraccionRetDiv,
                    arrIngDividendos
                )
                
                return {
                    codFraccionRetDiv
                }

            } catch (error) {
                throw error;
            }
        })
    }


    private async insertArrDetFraccionDividendo(
        cnx: CnxInterface,
        codEmpresa: number,
        codFraccionRetDiv: number,
        arrObjDet: ConfDetRetenionDividendosProcesoInterface[]
    ){
        try{
            const confRetencionDividendosDetComponent = new ConfRetencionDividendosDetComponent()
            let index = 1;
            const [datos] = await confRetencionDividendosDetComponent.getMaxCodDetFraccionRetDividendoByCod(
                cnx,
                codEmpresa,
                codFraccionRetDiv
            );
            index = Number(datos.codDetFraccionRetDividendo) + 1;
            for(const det of arrObjDet){
                det.codEmpresa = codEmpresa;
                det.codFraccionRetDividendo = codFraccionRetDiv;
                det.codDetFraccionRetDividendo = index;

                await confRetencionDividendosDetComponent.insert(
                    cnx,
                    det
                )

                index++;
            }
            return true

        } catch (error) {
            throw error;
        } 
    }
    
    /**
     * @description Actualiza fraccion retencion dividendo y det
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

                const codEmpresa              = Number(req.params.codEmpresa);
                const codFraccionRetDividendo = Number(req.params.codFraccionRetDividendo);
                const body                    = req.body as ConfRetencionDividendosUpdateInterface;

                const {
                    anio,
                    arrActDividendos,
                    arrElimCodDetFraccionRetDividendo,
                    arrIngDividendos
                } = body;

                await new ConfRetencionDividendosCabComponent().update(
                    cnxTran,
                    codEmpresa,
                    codFraccionRetDividendo,
                    anio
                );

                if(arrIngDividendos.length > 0 ){
                    await this.insertArrDetFraccionDividendo(
                        cnxTran,
                        codEmpresa,
                        codFraccionRetDividendo,
                        arrIngDividendos
                    );
                }

                if(arrActDividendos.length > 0 ){
                    await this.updateArrDetFraccionDividendo(
                        cnxTran,
                        codEmpresa,
                        codFraccionRetDividendo,
                        arrActDividendos
                    );
                }

                if(arrElimCodDetFraccionRetDividendo.length > 0 ){
                    await this.hardDeleteArrDetFraccionDividendo(
                        cnxTran,
                        codEmpresa,
                        codFraccionRetDividendo,
                        arrElimCodDetFraccionRetDividendo
                    );
                }

                return {
                    codFraccionRetDividendo
                };

            } catch (error) {
               throw error;
            } 
        });
    }

    private async updateArrDetFraccionDividendo(
        cnx: CnxInterface,
        codEmpresa: number,
        codFraccionRetDiv: number,
        arrObjDet: ConfDetRetenionDividendosProcesoInterface[]
    ){
        try{
            const confRetencionDividendosDetComponent = new ConfRetencionDividendosDetComponent();

            const objCondiciones:ConfDetRetencionDividendosClavesInterface = {
                codEmpresa,
                codDetFraccionRetDividendo: 0,
                codFraccionRetDividendo: codFraccionRetDiv
            };
            for(const det of arrObjDet){
                delete det.codEmpresa;
                objCondiciones.codDetFraccionRetDividendo = det.codDetFraccionRetDividendo;
                await confRetencionDividendosDetComponent.updateByCods(
                    cnx,
                    objCondiciones,
                    det
                );
            }
            return true;

        } catch (error) {
            throw error;
        } 
    }

    private async hardDeleteArrDetFraccionDividendo(
        cnx: CnxInterface,
        codEmpresa: number,
        codFraccionRetDiv: number,
        arrElimDet: number[],
    ){
        try{
            const confRetencionDividendosDetComponent = new ConfRetencionDividendosDetComponent();

            const objCondiciones:ConfDetRetencionDividendosClavesInterface = {
                codEmpresa,
                codDetFraccionRetDividendo: 0,
                codFraccionRetDividendo: codFraccionRetDiv
            };    
            for(const det of arrElimDet){
                objCondiciones.codDetFraccionRetDividendo = det;
                await confRetencionDividendosDetComponent.hardDelete(
                    cnx,
                    objCondiciones,
                );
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