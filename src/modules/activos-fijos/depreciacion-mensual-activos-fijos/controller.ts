import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import {
    AfiDepreciacionMensualActivosFijosGetAllInterface, 
    AfiDepreciacionMensualActivosFijosInterface,
    AfiDepreciacionMensualGetCalculoInterface
} from '../../../interfaces/financiero/activos-fijos/afiDepreciacionMensualActivosFijos.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiDepreciacionMensualActivosFijosComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import AfiActivoFijoComponent from "../activo-fijo/component";
import { AfiActivoFijoModel } from "../../../entities/afiActivoFijoModel";
import { EntityManager } from "typeorm";
import AfiDepreciacionCabComponent from "../depreciacion-cab/component";
import AfiDepreciacionDetComponent from "../depreciacion-det/component";
import AfiHistoricoDepreciacionComponent from "../historico-depreciacion/component";
import { AfiDepreciacionCabProcesoInterface } from "../../../interfaces/financiero/activos-fijos/afiDepreciacionCab.interface";
import { AfiDepreciacionDetProcesoInterface } from "../../../interfaces/financiero/activos-fijos/afiDepreciacionDet.interface";
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';

export default class AfiDepreciacionMensualActivosFijosController implements ControllerInterface {
    
    /**
     * @description Lista activos fijos (depreciacion mensual) por filtros
     * @param req 
     * @returns array
     */
     getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiDepreciacionMensualActivosFijosGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiDepreciacionMensualActivosFijosComponent().getAll(
                cnx,
                filtros,
                paginacion
            );

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresa historico depreciacion, cab depreciacion y det depreciacion
     * actualiza activo fijo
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
                const payload = req.body as AfiDepreciacionMensualActivosFijosInterface;

                const {
                    codEmpresa,
                    arrObjActivoFijo
                } = payload;

                const afiDepreciacionCabComponent = new AfiDepreciacionCabComponent();
                const afiDepreciacionDetComponent = new AfiDepreciacionDetComponent();
                const afiHistoricoDepreciacionComponent = new AfiHistoricoDepreciacionComponent();
                let numInvocAntSecuencia = 0;
                for(const activo of arrObjActivoFijo){

                    const [ datosActivoFijo ] = await new AfiActivoFijoComponent().getByCodActivoFijo(
                        cnxTran,
                        codEmpresa,
                        activo.codActivoFijo
                    )

                    const {
                        fechaUltimaDepreciacion,
                        valorDepMensual,
                        valorActivo,
                        anioVidaUtil
                    } = datosActivoFijo

                    let fecha = new Date(fechaUltimaDepreciacion);
                    let anio =  fecha.getFullYear();
                    let mes = fecha.getMonth() + 2;
                    if(mes > 12){
                        anio++;
                        mes = 1;
                    }
                    let ultimoDia = Number(new Date(anio, mes, 0).getDate());
                    const fechaDepreciacion = new Date(anio +'-'+ mes +'-'+ ultimoDia);

                    const afiActivoFijoModel = new AfiActivoFijoModel();
                    afiActivoFijoModel.valorDepRev          = activo.depAcumuladaPosterior;
                    afiActivoFijoModel.fechaUltDepreciacion = fechaDepreciacion;
                    afiActivoFijoModel.valorResidual        = activo.valorResidualPosterior;

                    await new AfiActivoFijoComponent().update(
                        cnxTran,
                        codEmpresa,
                        activo.codActivoFijo,
                        afiActivoFijoModel
                    )
                    
                    const totalDepreciacion = Number(((valorDepMensual * ultimoDia ) / 31).toFixed(4));
                    
                    const objDepreciacionCab:AfiDepreciacionCabProcesoInterface = {
                        codEmpresa,
                        estado: "A",
                        fechaDepreciacion,
                        totalDepreciacion,
                        codCabTransaccion: '0',
                        fecAnulacion     : null
                    } 

                    const codCabDepreciacion = await afiDepreciacionCabComponent.insert(
                        cnxTran,
                        objDepreciacionCab,
                        numInvocAntSecuencia
                    );

                    const objDepreciacionDet:AfiDepreciacionDetProcesoInterface = {
                        codEmpresa,
                        secDetDepreciacion: 1,
                        codCabDepreciacion,
                        codActivoFijo: activo.codActivoFijo,
                        valorActivo,
                        depreciacionAcumulada: activo.depAcumuladaPosterior,
                        valorLibros: activo.valorResidualPosterior,
                        porcentajeDepreciacion: anioVidaUtil,
                        valorDepreciacion: totalDepreciacion,
                        diasDepreciacion : Number(ultimoDia),
                    } 

                    await afiDepreciacionDetComponent.insert(
                        cnxTran,
                        objDepreciacionDet
                    );

                    const objHistorico = {
                        codEmpresa,
                        codActivo: activo.codActivoFijo,
                        codCabDepreciacion,
                        fecDepreciacion: fechaDepreciacion,
                        valorDepreciacion: valorActivo,
                        nroMes: Number(mes),
                        valorActivo,
                        estadoDepreciacion: "A",
                    }

                    await afiHistoricoDepreciacionComponent.insert(
                        cnxTran,
                        objHistorico
                    );
                    numInvocAntSecuencia ++;
                }

                return {
                    codEmpresa
                };

            } catch (error) {
                throw error;
            }
        });
    }

    /**
     * @description Calcula depreciacion mensual de un activo
     * @param req 
     * @returns object
     */
     async getDepreciacion(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const payload = req.query as unknown as AfiDepreciacionMensualGetCalculoInterface;
                
                const {
                    codEmpresa,
                    valorActivo,
                    fecAdquisicion,
                    fecUltimaDepreciacion,
                    porcDepreciacion
                } = payload;

                const {
                    periodoContable,
                    incluirDiaAdquisicion,
                    periodoContableMes} = await this.getPeriodoContable(cnxTran,codEmpresa)
                
                const porc = porcDepreciacion / 100

                let aux = fecAdquisicion.split('-')
                if(Number(aux[2]) < 9){
                    aux[2] = aux[2].substring(1) 
                }

                const fechaAdqui = new Date(`${aux[0]}-${aux[1]}-${aux[2]}`)
                const anio = fechaAdqui.getFullYear()
                const mes =  (fechaAdqui.getMonth() + 1)
                const diaAdquisicion = fechaAdqui.getDate()
                const ultimoDiasMes = new Date(anio, mes, 0).getDate();

                let diasMes = 30
                if(!periodoContableMes){
                    diasMes = ultimoDiasMes
                }
                const depreciacionMensual = (((valorActivo * porc)/periodoContable)*diasMes).toFixed(4)
                
                let diasRestantes = diasMes - diaAdquisicion 
               
                if(incluirDiaAdquisicion){
                    diasRestantes++
                }
                if(fecAdquisicion === fecUltimaDepreciacion){
                    diasRestantes = 1
                }
                const depreciacionMensualAdq = (((valorActivo * porc)/periodoContable)*diasRestantes).toFixed(4)
                
                const valorResidual = valorActivo - Number(depreciacionMensualAdq)

                return {
                    depreciacionMensual,
                    depreciacionMensualAdq,
                    valorResidual,
                    depreciacionAcumulada: depreciacionMensualAdq
                };

            } catch (error) {
                throw error;
            }
        });
    }

    public async getPeriodoContable(
        cnx: CnxInterface,
        codEmpresa: number
        ){
            try{
                const segEmpresaParam = ['periodo_contable_anio','periodo_contable_mes','incluir_dia_adquisicion']
                let res = {
                    periodoContable: 360,
                    periodoContableMes: true,
                    incluirDiaAdquisicion: true
                }
                for(const param of segEmpresaParam){

                    let { txtParametro } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                        cnx,
                        codEmpresa,
                        param
                    );
                    switch (param) {
                        case 'periodo_contable_anio':
                            if(txtParametro !== 'S')
                                res.periodoContable = 365;
                            break;
                        case 'periodo_contable_mes':
                            if(txtParametro !== 'S')
                                res.periodoContableMes = false
                            break;
                         case 'incluir_dia_adquisicion':
                            if(txtParametro !== 'S')
                                res.incluirDiaAdquisicion = false
                            break;
                    }
                }
            return res
        } catch (error) {
            throw error;
        }
    }

    update(req: Request) {
        throw new Error("Method not implemented.");
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }
    
}