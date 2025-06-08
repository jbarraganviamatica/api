import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumPaisCatalogoComponent from './component';
import { EntityManager } from 'typeorm';
import {
    ArrObjAgruparCatalogoInterface,
    ArrObjAgruparPaisInterface,
    ArrObjEliPaisCatalogoInterface,
    ArrObjPaisCatalogoInterface,
    CumPaisCatalogoInsertInterface,
    CumPaisCatalogoProcesoInterface, 
    UpdateSegPaisUafInterface
} from '../../../interfaces/financiero/fiduciaria/cumPaisCatalogo.interface';
import CumCatalogoComponent from '../catalogo/component';
import { CumCatalogoModel } from '../../../entities/cumCatalogoModel';
import { CumPaisModel } from '../../../entities/cumPaisModel';
import CumPaisComponent from '../pais/component';
import CumMatrizDetalleComponent from '../matriz-detalle/component';
import { SegParametroGeneralControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { 
    URL_PAIS_BY_NOMBRE, 
    URL_PAIS_UPDATE_UAF 
} from '../../../globals/seguridad/urlEndpoints';

export default class CumPaisCatalogoController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    /**
     * @description Listar pais catalogo 
     * @param req 
     * @returns array
     */
    async getAllSinPaginacion(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;

            return await new CumPaisCatalogoComponent().getAllSinPaginacion(
                cnx
            );

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso pais catalogo
     * ingreso cum catalogo
     * ingreso cum pais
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
                
                const { 
                    arrObjPaisCatalogo,
                    arrObjEliPaisCatalogo
                } = req.body as CumPaisCatalogoInsertInterface;

                let arrObjInsertPais = await this.agruparPaisByName(arrObjPaisCatalogo);
                let arrObjInsertCatalogo = await this.agruparCatalogoByName(arrObjPaisCatalogo);

                let arrObjUpdatePais = await this.agruparPais(arrObjPaisCatalogo);

                const { valParametro }  = await new SegParametroGeneralControllerLib().getParametrosByCodParametro(
                    cnxTran,
                    "cum_cod_catalogo_pais"
                );

                if(!valParametro)
                    throw new Error(NO_EXISTE_REGISTRO('cum_cod_catalogo_pais'));

                const codTipoCatalogo = valParametro;
                
                if(arrObjInsertCatalogo.length > 0)
                    arrObjInsertCatalogo = await this.insertArrObjIngCatalogo(
                        cnxTran,
                        codTipoCatalogo,
                        arrObjInsertCatalogo
                    );

                if(arrObjInsertPais.length > 0)
                    arrObjInsertPais = await this.insertArrObjIngPais(
                        cnxTran,
                        arrObjInsertPais
                    );
                
                if(arrObjUpdatePais.length > 0)
                    await this.updateArrObjPais(
                        cnxTran,
                        arrObjUpdatePais
                    );

                if(arrObjEliPaisCatalogo.length > 0)
                    await this.hardDeleteArrObjPaisCatalogo(
                        cnxTran,
                        arrObjEliPaisCatalogo
                    );

                for(const det of arrObjPaisCatalogo){

                    const { nombrePais, nombreCatalogo, codPais, codCatalogo, valorRiesgo } = det;
                    
                    const payload: CumPaisCatalogoProcesoInterface = {
                        codPais : codPais ?? arrObjInsertPais.find(pais => pais.nombrePais === nombrePais ).codPais,
                        codCatalogo: codCatalogo ?? arrObjInsertCatalogo.find(catalogo => catalogo.nombreCatalogo === nombreCatalogo ).codCatalogo,
                        valorRiesgo 
                    };

                    await new CumPaisCatalogoComponent().insert(
                        cnxTran,
                        payload
                    );
                }

                return {
                    codTipoCatalogo
                }

            } catch (error) {
                throw error;
            }
        })
    }


    private async agruparPais(
        arrObjIngCatalogo: ArrObjPaisCatalogoInterface []
    ){
        try {
            const agruparPorPais = arrObjIngCatalogo.reduce<{ [key: string]: ArrObjPaisCatalogoInterface[] }>(
                (acc, obj) => {
                    if (obj.codPais != null) {
                        if (!acc[obj.codPais]) {
                            acc[obj.codPais] = [];
                        }
                        acc[obj.codPais].push(obj);
                    }
                    return acc;
                },
                {}
            );

            const resp = Object.entries(agruparPorPais).map(([codPais, objetos]) => ({
                codPais: Number(codPais),
                valorRiesgo: 0,
                abrPais: objetos[0].abrPais,
                nombrePais: objetos[0].nombrePais,
                abrNacionalidad: objetos[0].abrNacionalidad,
                datos: objetos,
            }));

            return resp;

        } catch (error) {
            throw new Error(error);
        }
    }

    private async agruparPaisByName(
        arrObjIngCatalogo: ArrObjPaisCatalogoInterface []
    ){
        try {
            const agruparPorPais = arrObjIngCatalogo.reduce<{ [key: string]: ArrObjPaisCatalogoInterface[] }>(
                (acc, obj) => {
                    if (obj.codPais === null) {
                        if (!acc[obj.nombrePais]) {
                            acc[obj.nombrePais] = [];
                        }
                        acc[obj.nombrePais].push(obj);
                    }
                    return acc;
                },
                {}
            );

            const resp = Object.entries(agruparPorPais).map(([nombrePais, objetos]) => ({
                codPais: null,
                valorRiesgo: 0,
                nombrePais,
                abrPais: objetos[0].abrPais,
                abrNacionalidad: objetos[0].abrNacionalidad,
                datos: objetos,
            }));

            return resp;

        } catch (error) {
            throw new Error(error);
        }
    }

    private async agruparCatalogoByName(
        arrObjIngCatalogo: ArrObjPaisCatalogoInterface []
    ){
        try {
            const agruparPorPais = arrObjIngCatalogo.reduce<{ [key: string]: ArrObjPaisCatalogoInterface[] }>(
                (acc, obj) => {
                    if (obj.codCatalogo === null) {
                        if (!acc[obj.nombreCatalogo]) {
                            acc[obj.nombreCatalogo] = [];
                        }
                        acc[obj.nombreCatalogo].push(obj);
                    }
                    return acc;
                },
                {}
            );

            const resp =Object.entries(agruparPorPais).map(([nombreCatalogo, objetos]) => ({
                codCatalogo: null,
                nombreCatalogo,
                datos: objetos,
            }));

            return resp;

        } catch (error) {
            throw new Error(error);
        }
    }

    private async insertArrObjIngCatalogo(
        cnx: CnxInterface,
        codTipoCatalogo: number,
        arrObjCatalogo: ArrObjAgruparCatalogoInterface []
    ){
        try {
            let numInvocAntSecuencia = 0;
            for(const det of arrObjCatalogo){

                const cumCatalogoModel = new CumCatalogoModel;
                cumCatalogoModel.codTipoCatalogo = codTipoCatalogo;
                cumCatalogoModel.descripcion = det.nombreCatalogo;
                cumCatalogoModel.codAdicional = det.datos[0].codAdicional;
                cumCatalogoModel.estado = 'A';
                        
                const { codCatalogo }  = await new CumCatalogoComponent().insert(
                    cnx,
                    cumCatalogoModel,
                    numInvocAntSecuencia
                );

                det.codCatalogo = codCatalogo;
                numInvocAntSecuencia ++;
            }

            return arrObjCatalogo;

        } catch (error) {
            throw new Error(error);
        }
    }

    private async insertArrObjIngPais(
        cnx: CnxInterface,
        arrObjPais: ArrObjAgruparPaisInterface []
    ){
        try {
            for(const det of arrObjPais){

                const cantidad = det.datos.filter(item => item.valorRiesgo > 0).length;
                det.valorRiesgo = det.datos.reduce((inc, data) => inc + data.valorRiesgo, 0 ) / cantidad;

                if(!det.datos[0].codPaisErp){
                    const { data: { data: datosPais } } = await SeguridadHelper.getByCod(URL_PAIS_BY_NOMBRE, det.nombrePais);    
                    if(datosPais){
                        det.datos[0].codPaisErp = datosPais?.codPais;
                    }
                }

                const cumPaisModel = new  CumPaisModel;
                cumPaisModel.nombre = det.nombrePais;
                cumPaisModel.valorRiesgo = Number(det.valorRiesgo.toFixed(2));
                cumPaisModel.codPaisErp = det.datos[0].codPaisErp;
                cumPaisModel.abrNacionalidad = det.abrNacionalidad;
                cumPaisModel.abrPais = det.abrPais;
                cumPaisModel.estado = 'A';
                        
                const { codPais } = await new CumPaisComponent().insert(
                    cnx,
                    cumPaisModel
                );

                det.codPais = codPais;
            }

            return arrObjPais;

        } catch (error) {
            throw new Error(error);
        }
    }

    private async updateArrObjPais(
        cnx: CnxInterface,
        arrObjPais: ArrObjAgruparPaisInterface []
    ){
        try {
            for(const det of arrObjPais){
                
                const codPaisErp = det.datos[0].codPaisErp;

                const cantidad = det.datos.filter(item => item.valorRiesgo > 0).length;
                det.valorRiesgo = det.datos.reduce((inc, data) => inc + data.valorRiesgo, 0 ) / cantidad;

                const cumPaisModel = new  CumPaisModel;
                cumPaisModel.nombre = det.nombrePais;
                cumPaisModel.valorRiesgo = Number(det.valorRiesgo.toFixed(2));
                cumPaisModel.codPaisErp = codPaisErp;
                cumPaisModel.abrNacionalidad = det.abrNacionalidad;
                cumPaisModel.abrPais = det.abrPais;
                        
                await new CumPaisComponent().updateByCodPais(
                    cnx,
                    det.codPais,
                    cumPaisModel
                );

                if(codPaisErp){

                    const payload: UpdateSegPaisUafInterface ={
                        nomPais: det.nombrePais,
                        codNacionalidadUaf: det.abrNacionalidad,
                        codPaisUaf: det.abrPais
                    }

                    await SeguridadHelper.updateSimple(
                        URL_PAIS_UPDATE_UAF, 
                        codPaisErp, 
                        payload
                    );    
                }
                
            }

            return arrObjPais;

        } catch (error) {
            throw new Error(error);
        }
    }

    private async hardDeleteArrObjPaisCatalogo(
        cnx: CnxInterface,
        arrObjEliPaisCatalogo: ArrObjEliPaisCatalogoInterface []
    ){
        try {
            for (const det of arrObjEliPaisCatalogo){

                const { codPais, codCatalogo } = det;

                const matrizDetalle = await new CumMatrizDetalleComponent().getByCodPaisAndCodCatalogo(
                    cnx,
                    codPais,
                    codCatalogo
                );

                if(matrizDetalle.length > 0)
                    throw new Error(`El pais ${codPais} y catalogo ${codCatalogo} no se pueden eliminar`);

                await new CumPaisComponent().hardDelete(
                    cnx,
                    codPais
                );

                await new CumCatalogoComponent().hardDelete(
                    cnx,
                    codCatalogo
                );

                await new CumPaisCatalogoComponent().hardDelete(
                    cnx,
                    codPais,
                    codCatalogo
                );

            }

            return true;

        } catch (error) {
            throw new Error(error);
        }
    }

    update(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
}