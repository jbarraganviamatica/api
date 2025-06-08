import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_REGISTRO, NO_TIENE_DETALLE } from '../../../globals/seguridad/mensajes';
import ConAsientoPlantillaDetComponent from '../plantilla-asientos-det/component';
import ConPlantillaAsientoCabComponent from './component';
import { 
    ConAsientoPlantillaActualizarInterface, 
    ConAsientoPlantillaCabClavesInterface, 
    ConAsientoPlantillaGetAllInterface, 
    ConAsientoPlantillaGetAllSinPaginacionInterface, 
    ConAsientoPlantillaIngresarInterface 
} from '../../../interfaces/financiero/contabilidad/conAsientoPlantillaCab.interface';
import { 
    ConAsientoPlantillaDetProcesoInterface, 
    ConAsientoPlantillaDetClavesInterface 
} from '../../../interfaces/financiero/contabilidad/conAsientoPlantillaDet.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';

export default class ConPlantillaAsientoCabController implements ControllerInterface {
    
    /**
     * @description Listar plantilla de asientos por filtros
     * @param req 
     * @returns array
     */
     getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConAsientoPlantillaGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new ConPlantillaAsientoCabComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar plantilla de asientos (sin paginacion) 
     * @param req 
     * @returns array
    */                      
    async getAllSinPaginacion(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const objFiltros        = req.query as unknown as ConAsientoPlantillaGetAllSinPaginacionInterface;

            return new ConPlantillaAsientoCabComponent().getAllSinPaginacion(cnx, objFiltros);
            
        } catch (error) {
                throw error;
        }
    }

    /**
     * @description Listar plantilla de asientos por cod
     * @param req 
     * @returns object
    */
    async getByCodPlantilla(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCabPlantilla   = Number(req.params.codCabPlantilla);

            const [ datosPlantillaAsiento ] = await new ConPlantillaAsientoCabComponent().getByCodPlantilla(
                cnx,
                codEmpresa,
                codCabPlantilla
            );
            
            if(!datosPlantillaAsiento)
                throw new Error(NO_EXISTE_REGISTRO('plantilla de asiento'));
                
            return datosPlantillaAsiento;
        } catch (error) {
            throw error;
        }
    }

    /**
    * @description Listar plantilla de asientos para combo
    * @param req
    * @returns ConCabPlantillaModel[]
    */
     getComboPlantilla(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.query.codEmpresa);

        return new ConPlantillaAsientoCabComponent().getComboPlantilla(cnx, codEmpresa);
    }

    /**
     * @description Ingresar plantilla de asientos y detalle
     * @param req 
     * @returns object
    */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        const {
            datosInformativos,
            arrObjIngDetPlantilla
        } = req.body as ConAsientoPlantillaIngresarInterface;

        const { codEmpresa } = datosInformativos;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                if(arrObjIngDetPlantilla.length === 0)
                    throw new Error(NO_TIENE_DETALLE('arrObjIngDetPlantilla'));

                const codCabPlantilla = await new ConPlantillaAsientoCabComponent().insert(cnxTran, datosInformativos);

                const objPlantillaCabClaves: ConAsientoPlantillaCabClavesInterface = {
                    codEmpresa,
                    codCabPlantilla
                };

                await this.insertArrObjDetPlantilla(
                    cnxTran,
                    objPlantillaCabClaves,
                    arrObjIngDetPlantilla
                );

                return {
                    codCabPlantilla
                };
            } catch (error) {
                throw error;
            }
        }); 
    }

    private async insertArrObjDetPlantilla(
        cnx: CnxInterface,
        objPlantillaCabClaves: ConAsientoPlantillaCabClavesInterface,
        arrObjIngDetPlantilla: ConAsientoPlantillaDetProcesoInterface[]
    ) {
        try {
            const conAsientoPlantillaDetComponent = new ConAsientoPlantillaDetComponent();

            const { codEmpresa, codCabPlantilla } = objPlantillaCabClaves;

            const { txtParametro: agruparDetalle } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                cnx,
                codEmpresa,
                'agrupar_detalle_asientos'
            );

            const [ datoSecuencia ] = await conAsientoPlantillaDetComponent.getMaxCodByCodCabPlantilla(
                cnx,
                codEmpresa,
                codCabPlantilla
            );

            let secDetPlantilla = 1;

            if(datoSecuencia.secDetPlantilla)
                secDetPlantilla = datoSecuencia.secDetPlantilla + 1;

            for(const detallePlantilla of arrObjIngDetPlantilla) {
                detallePlantilla.codEmpresa      = codEmpresa;
                detallePlantilla.codCabPlantilla = codCabPlantilla;
               
                if(agruparDetalle == 'S'){
                    if(detallePlantilla.valMonedaLocalDebito == detallePlantilla.valMonedaLocalCredito){
                        const aux: ConAsientoPlantillaDetProcesoInterface = {
                            codCuenta: detallePlantilla.codCuenta,
                            txtDetalle: detallePlantilla.txtDetalle,
                            codEmpresa,
                            codCabPlantilla,
                            secDetPlantilla,
                            valMonedaLocalDebito: detallePlantilla.valMonedaLocalDebito,
                            valMonedaLocalCredito: null
                        }
                        await conAsientoPlantillaDetComponent.insert(cnx, aux); 
                        detallePlantilla.valMonedaLocalDebito = null;
                        secDetPlantilla ++;
                    }
                }
                detallePlantilla.secDetPlantilla = secDetPlantilla;
                await conAsientoPlantillaDetComponent.insert(cnx, detallePlantilla);     
                secDetPlantilla++;
                
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Actualizar plantilla e ingresar/actualizar/eliminar det
     * @param req 
     * @returns object
    */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso: conn
                };

                const codEmpresa        = Number(req.params.codEmpresa);
                const codCabPlantilla   = Number(req.params.codCabPlantilla);

                const {
                    datosInformativos,
                    arrObjIngDetPlantilla,
                    arrObjActDetPlantilla,
                    arrElimDetPlantilla
                } = req.body as ConAsientoPlantillaActualizarInterface;

                await new ConPlantillaAsientoCabComponent().update(
                    cnxTran,
                    codEmpresa,
                    codCabPlantilla,
                    datosInformativos
                );

                const objPlantillaCabClaves: ConAsientoPlantillaCabClavesInterface = {
                    codEmpresa,
                    codCabPlantilla
                }; 

                if(arrElimDetPlantilla.length > 0)
                    await this.hardDeleteDetalle(
                        cnxTran,
                        objPlantillaCabClaves,
                        arrElimDetPlantilla
                    );
                if(arrObjActDetPlantilla.length > 0)
                    await this.updateArrObjDetPlantilla(
                        cnxTran,
                        objPlantillaCabClaves,
                        arrObjActDetPlantilla
                    );
                if(arrObjIngDetPlantilla.length > 0)
                    await this.insertArrObjDetPlantilla(
                        cnxTran,
                        objPlantillaCabClaves,
                        arrObjIngDetPlantilla
                    );

                return {
                    codCabPlantilla
                };
            } catch (error) {
                throw error;
            }
        });
    }

    private async updateArrObjDetPlantilla(
        cnx: CnxInterface,
        objPlantillaCabClaves: ConAsientoPlantillaCabClavesInterface,
        arrObjActDetPlantilla: ConAsientoPlantillaDetProcesoInterface[]
    ) {
        try {
            const conAsientoPlantillaDetComponent = new ConAsientoPlantillaDetComponent();

            for(const asientoDet of arrObjActDetPlantilla) {
                const objCondiciones: ConAsientoPlantillaDetClavesInterface = {
                    ...objPlantillaCabClaves,
                    secDetPlantilla: asientoDet.secDetPlantilla
                };

                delete asientoDet.secDetPlantilla;

                await conAsientoPlantillaDetComponent.updateByCods(
                    cnx,
                    objCondiciones,
                    asientoDet
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Eliminar plantilla (forma logica)
     * @param req 
     * @returns object
    */
    async delete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCabPlantilla   = Number(req.params.codCabPlantilla);

            await new ConPlantillaAsientoCabComponent().delete(
                cnx,
                codEmpresa,
                codCabPlantilla
            );

            return {
                codCabPlantilla
            };
        } catch (error) {
            throw error;
        }
    }

    private async hardDeleteDetalle(
        cnx: CnxInterface,
        objPlantillaCabClaves: ConAsientoPlantillaCabClavesInterface,
        arrDetPlantilla: number[]
    ) {
        try {
            const conAsientoPlantillaDetComponent = new ConAsientoPlantillaDetComponent();

            for(const secDetPlantilla of arrDetPlantilla) {
                const objCondiciones: ConAsientoPlantillaDetClavesInterface = {
                    ...objPlantillaCabClaves,
                    secDetPlantilla
                };

                await conAsientoPlantillaDetComponent.hardDelete(cnx, objCondiciones);
            }

            return true;
        } catch (error) {
            throw error;
        }
    }
}