import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { 
    AfiActivoFijoDardebajaInterface,
    AfiActivoFijoGetAllInterface,
    AfiActivoFijoProcesoInterface,
    AfiActivoFijoUpdateInterface
  } from '../../../interfaces/financiero/activos-fijos/afiActivoFijo.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiActivoFijoComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { EntityManager } from "typeorm";
import AfiDepreciacionCabComponent from "../depreciacion-cab/component";
import { AfiDepreciacionCabProcesoInterface } from "../../../interfaces/financiero/activos-fijos/afiDepreciacionCab.interface";
import { AfiDepreciacionDetProcesoInterface } from "../../../interfaces/financiero/activos-fijos/afiDepreciacionDet.interface";
import AfiDepreciacionDetComponent from "../depreciacion-det/component";
import AfiHistoricoDepreciacionComponent from "../historico-depreciacion/component";
import AfiModeloEquipoComponent from "../modelo-equipo/component";
import AfiModifMasivaActivosFijosController from "../modif-masiva-activos-fijos/controller";
import AfiDepreciacionMensualActivosFijosController from "../depreciacion-mensual-activos-fijos/controller";
import { AfiCaracteristicaDatoCondicionesInterface, AfiCaracteristicaDatoIngresarInterface } from "../../../interfaces/financiero/activos-fijos/afiCaracteristicaDato.interface";
import AfiCaracteristicaDatoComponent from "../caracteristica-dato/component";
import { AfiCaracteristicaDatoModel } from "../../../entities/afiCaracteristicaDatoModel";
import { AfiModifMasivaActivosFijosCaracteristicaDatoInterface } from "../../../interfaces/financiero/activos-fijos/afiModifMasivaActivosFijos.interface";

export default class AfiActivoFijoController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }
        
   /**
     * @description Lista activo fijo por filtros
     * @param req 
     * @returns array
     */
    getAllByEstActivoFijo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiActivoFijoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiActivoFijoComponent().getAllByEstActivoFijo(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista activo fijo por cod activo fijo
     * @param req
     * @returns object
     */
     async getByCodActivoFijo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codActivoFijo         = Number(req.params.codActivoFijo);

            const [ datosActivoFijo ] = await new AfiActivoFijoComponent().getByCodActivoFijo(
                cnx,
                codEmpresa,
                codActivoFijo
            );

            if(!datosActivoFijo)
                throw new Error(NO_EXISTE_REGISTRO('activo fijo'));
                
            return datosActivoFijo;

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso activo fijo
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

                const activoFijo = req.body as AfiActivoFijoProcesoInterface;

                const codActivoFijo = await this.insertArrObjActivoFijo(
                    cnxTran,
                    activoFijo,
                    activoFijo.cantActivos
                );

                return {
                    codActivoFijo
                };

            } catch (error) {
                throw error;
            }
        });
    }

    private async insertArrObjActivoFijo(
        cnx: CnxInterface,
        objActivoFijo: AfiActivoFijoProcesoInterface,
        cantidad: number
    ) {
        try {
            const {
                fechaAdq,
                fechaUltDepreciacion,
                codEmpresa,
                valorDepMensual,
                valorDepMensualAdq,
                valorActivo,
                anioVidaUtil,
                arrObjIngCaracteristicaDato
            } = objActivoFijo
            const arrActivoFijo = [];
            let diferenciaEnMeses = new Date(fechaUltDepreciacion).getMonth() - new Date(fechaAdq).getMonth() + (12 * (new Date(fechaUltDepreciacion).getFullYear() - new Date(fechaAdq).getFullYear()));
            if(diferenciaEnMeses === 0){
                diferenciaEnMeses = 1;
            }
            let diasMes = 30
            const { periodoContableMes } = await new AfiDepreciacionMensualActivosFijosController().getPeriodoContable(
                cnx,
                codEmpresa)
            let codActivoFijo = 0;
            const afiActivoFijoComponent = new AfiActivoFijoComponent();
            const afiDepreciacionCabComponent = new AfiDepreciacionCabComponent();
            const afiDepreciacionDetComponent = new AfiDepreciacionDetComponent();
            const afiHistoricoDepreciacionComponent = new AfiHistoricoDepreciacionComponent();
            let numInvocAntSecuencia = 0;
            for(let i = 0; i < cantidad; i++) { 

                objActivoFijo.cantActivos = i+1;
                delete objActivoFijo.valorDepMensualAdq;
                objActivoFijo.valorDebaja = null;
                objActivoFijo.codDetFactura = null;
                objActivoFijo.codArea = null;
                objActivoFijo.codUsuarioPermiso = null;
                codActivoFijo = await afiActivoFijoComponent.insert(
                    cnx,
                    objActivoFijo,
                    i
                ); 
                arrActivoFijo.push(codActivoFijo);
                let fechaDepreciacion = new Date(fechaAdq);
                let totalDepreciacion = valorDepMensualAdq;
                
                let anio = fechaDepreciacion.getFullYear();
                let mes = Number(fechaDepreciacion.getUTCMonth() + 1);
                let diasDepreciacion = Number(new Date(anio, mes, 0).getDate());
               
                if(!periodoContableMes){
                    diasMes = diasDepreciacion;
                }

                diasDepreciacion = diasDepreciacion - fechaDepreciacion.getUTCDate();
                if(fechaAdq === fechaUltDepreciacion ){
                    diasDepreciacion = 1;
                }
                let depreciacionAcumulada = 0;
                let valorLibros = 0;
               
                for(let j = 0; j < diferenciaEnMeses; j++){
                    if(j > 0 && !periodoContableMes){
                        diasDepreciacion = diasMes;
                    }
                    totalDepreciacion = Number(((valorDepMensual * diasDepreciacion ) / diasMes).toFixed(4));

                    const objDepreciacionCab:AfiDepreciacionCabProcesoInterface = {
                        codEmpresa,
                        estado: "A",
                        fechaDepreciacion,
                        totalDepreciacion,
                        codCabTransaccion: '0',
                        fecAnulacion: null
                    } 

                    const codCabDepreciacion = await afiDepreciacionCabComponent.insert(
                        cnx,
                        objDepreciacionCab,
                        numInvocAntSecuencia
                    );

                    numInvocAntSecuencia++;
                    depreciacionAcumulada = Number((depreciacionAcumulada + totalDepreciacion).toFixed(4));
                    valorLibros = Number((valorActivo - depreciacionAcumulada).toFixed(4));
                     
                    const objDepreciacionDet:AfiDepreciacionDetProcesoInterface = {
                        codEmpresa,
                        secDetDepreciacion: 1,
                        codCabDepreciacion,
                        codActivoFijo,
                        valorActivo,
                        depreciacionAcumulada,
                        valorLibros,
                        porcentajeDepreciacion: anioVidaUtil,
                        valorDepreciacion: totalDepreciacion,
                        diasDepreciacion : Number(diasDepreciacion),
                    } 

                    await afiDepreciacionDetComponent.insert(
                        cnx,
                        objDepreciacionDet
                    );

                    const objHistorico = {
                        codEmpresa,
                        codActivo: codActivoFijo,
                        codCabDepreciacion,
                        fecDepreciacion: fechaDepreciacion,
                        valorDepreciacion: valorActivo,
                        nroMes: Number(mes),
                        valorActivo,
                        estadoDepreciacion: "A",
                    }

                    await afiHistoricoDepreciacionComponent.insert(
                        cnx,
                        objHistorico
                    );

                    mes++;
                    if(mes === 13){
                        anio++;
                        mes = 1;
                    }

                    diasDepreciacion = Number(new Date(anio, mes, 0).getDate());
                    let fechaSig = anio + "-" + mes + "-"+ diasDepreciacion;
                    fechaDepreciacion = new Date(fechaSig);

                }
            }
            if(arrObjIngCaracteristicaDato.length >0){

                await new AfiModifMasivaActivosFijosController().insertArrObjDato(
                    cnx,
                    codEmpresa,
                    arrActivoFijo,
                    arrObjIngCaracteristicaDato
                )
            }

            return codActivoFijo;

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Actualiza activo fijo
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
                const codActivoFijo = Number(req.params.codActivoFijo);
                const body       = req.body as AfiActivoFijoUpdateInterface;

                const { arrActCaracteristicaDato } = body
                delete body.arrActCaracteristicaDato
                
                const res = await new AfiActivoFijoComponent().update(
                    cnxTran,
                    codEmpresa,
                    codActivoFijo,
                    body
                )
                if(arrActCaracteristicaDato.length > 0){
                    await this.updateArrCaracteristicaDato(
                        cnxTran,
                        codEmpresa,
                        codActivoFijo,
                        arrActCaracteristicaDato
                    )
                }

                return {
                    codActivoFijo: res
                };

            } catch (error) {
                throw error;
            } 
        });
    }
    
    private async updateArrCaracteristicaDato(
        cnx: CnxInterface,
        codEmpresa: number,
        codActivoFijo: number,
        arrObjCaracDato: AfiModifMasivaActivosFijosCaracteristicaDatoInterface[]
    ){
        try{
           
            const condiciones : AfiCaracteristicaDatoCondicionesInterface= {
                codEmpresa,
                codActivoFijo,
                codCaracteristica: 0
            }
            for(const objCaract of arrObjCaracDato){

                condiciones.codCaracteristica = objCaract.codCaracteristica

                const afiCaracteristicaDatoModel = new AfiCaracteristicaDatoModel()
                afiCaracteristicaDatoModel.dato = objCaract.dato

                await new AfiCaracteristicaDatoComponent().updateCaracteristicaDato(
                    cnx,
                    condiciones,
                    afiCaracteristicaDatoModel
                )
            }
            return true

        } catch (error) {
            throw error;
        } 
    }

     /**
     * @description Da de baja  activo fijo
     * @param req 
     * @returns object
     */
    async darDeBaja(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
            const codEmpresa = Number(req.params.codEmpresa);
            const codConceptosDebaja = Number(req.params.codConceptosDebaja);
            const body       = req.body as AfiActivoFijoDardebajaInterface;
            const {
                arrObjIngActivoFijo
            } = body

            if(arrObjIngActivoFijo.length > 0){
                this.insertArrObjDardebaja(
                    cnx,
                    arrObjIngActivoFijo,
                    codEmpresa,
                    codConceptosDebaja
                );
            }
            return {
                codConceptosDebaja
            };
        } catch (error) {
            throw error;
        } 
    }


    private async insertArrObjDardebaja(
        cnx: CnxInterface,
        arrObjIngActivoFijo: number[],
        codEmpresa: number,
        codConceptosDebaja: number,
    ) {
        try {
            const afiActivoFijoComponent = new AfiActivoFijoComponent();
            for(let i= 0; i < arrObjIngActivoFijo.length; i++) { 

                await afiActivoFijoComponent.darDeBaja(
                    cnx,
                    codEmpresa,
                    arrObjIngActivoFijo[i],
                    codConceptosDebaja,
                ); 
            }

            return codEmpresa;

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Elimina activos fijos inactivos y modelo equipo
     * @param req 
     * @returns object
     */
     async deleteInactivos(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const codEmpresa = Number(req.query.codEmpresa);
                const listaActivos = String(req.query.listaActivos);

                const arrObjActivos = listaActivos.split(',');
                
                if(arrObjActivos.length > 0){
                    await this.hardDeleteInactivos(
                        cnxTran,
                        codEmpresa,
                        arrObjActivos
                    )
                }
                
                return {
                    codEmpresa
                };
        
            } catch (error) {
                throw error;
            }
        });
    }

    private async hardDeleteInactivos(
        cnx: CnxInterface,
        codEmpresa: number,
        arrObjActivoFijo: string[],
    ) {
        try {
            const afiActivoFijoComponent = new AfiActivoFijoComponent();
            const afiModeloEquipoComponent = new AfiModeloEquipoComponent();
            const arrCodModelo =  []
            for(const codActivoFijo of arrObjActivoFijo) {

                const [objActivo] =  await afiActivoFijoComponent.getByCodActivoFijo(
                    cnx,
                    codEmpresa,
                    Number(codActivoFijo)
                )

                let codModelo = objActivo.codModelo

                if(!codModelo)
                    codModelo = null
                
                if(codModelo != null) {
                    const repetido = arrCodModelo.filter((m) => m == codModelo)
                    if(repetido.length === 0){
                        await afiModeloEquipoComponent.hardDelete(
                            cnx, 
                            codEmpresa,
                            Number(codModelo)
                        )
                        arrCodModelo.push(codModelo)
                    }
                }
                
                await afiActivoFijoComponent.hardDelete(
                    cnx, 
                    codEmpresa,
                    Number(codActivoFijo)
                );
                
            }

            return true;

        } catch (error) {
            throw error;
        }
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }
    
}