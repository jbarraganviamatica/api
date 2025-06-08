import { Request, Response } from 'express';
import { REPORTE_NO_GENERADO } from '../../../globals/reportes/mensajes';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { AneImpAtsComprasGetAllInterface, AneImpAtsComprasUpdateProcesoInterface } from '../../../interfaces/financiero/anexos-impuestos/ats.interface';
import { reporteComprasAtsXls } from './reporteXls';
import AneImpAtsComponent from './component';

export default class AneImpAtsController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
    * @description Lista compras
    * @param req
    * @returns array
    */
    async getAllCompras(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload = req.query as unknown as AneImpAtsComprasGetAllInterface;
            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);
            
            return new AneImpAtsComponent().getAllCompras(
                cnx,
                filtros,
                paginacion
            );
            
        } catch (error) {
            throw error;
        }
    }

    /**
    * @description Lista compras para reporte
    * @param req
    * @returns array
    */
    async getAllComprasReporte(res: Response, req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload = req.query as unknown as AneImpAtsComprasGetAllInterface;
            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);
            
            const datos = await new AneImpAtsComponent().getAllCompras(
                cnx,
                filtros,
                paginacion
            );
            
            const resp = await this.generateComprasXLS(datos, res, req);

            return resp;
        } catch (error) {
            throw error;
        }
    }

    async generateComprasXLS(payload: any, res: Response, req:Request){

        const reporte = await reporteComprasAtsXls(payload, res, req)        
        
        if(reporte !== undefined){
            return reporte()
        }else{
            throw new Error(REPORTE_NO_GENERADO);
        };
    }
    
    
    /**
     * @description Lista detalle de compra por cod
     * @param req 
     * @returns object
    */
    async getByCodCompras(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);

            const [ datosCompra ] = await new AneImpAtsComponent().getByCodCompras(
                cnx,
                codEmpresa,
                codMovimiento
            );
            
            if(!datosCompra)
                throw new Error(NO_EXISTE_REGISTRO('compra'));
                
            return datosCompra;
        } catch (error) {
            throw error;
        }
    }

    /**
    * @description Lista ventas
    * @param req
    * @returns array
    */
    async getAllVentas(req: Request) {
        try {
            const cnx: CnxInterface     = req.conn;
            const payload = req.query as unknown as AneImpAtsComprasGetAllInterface;
            
            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AneImpAtsComponent().getAllVentas(
                cnx,
                filtros,
                paginacion
            );
            
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista retenciones tarjeta de credito
     * @param req 
     * @returns array
    */                      
    async getAllRetenciones(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const objFiltros        = req.query as unknown as AneImpAtsComprasGetAllInterface;

            return new AneImpAtsComponent().getAllRetenciones(cnx, objFiltros);
            
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista documentos anulados
     * @param req 
     * @returns array
    */                      
    async getAllAnulaciones(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const objFiltros        = req.query as unknown as AneImpAtsComprasGetAllInterface;

            return new AneImpAtsComponent().getAllAnulaciones(cnx, objFiltros);
            
        } catch (error) {
                throw error;
        }
    }

    insert(req: Request) {
        throw new Error('Method not implemented.');
    }

    update(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Actualiza compras
     * @param req 
     * @returns object
    */
    async updateCompras(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codMovimiento     = Number(req.params.codMovimiento);

        const payload = req.body as AneImpAtsComprasUpdateProcesoInterface;

        await new AneImpAtsComponent().updateCompras(
            cnx,
            codEmpresa,
            codMovimiento,
            payload
        );

        return {
            codMovimiento
        };
    }

    delete(req: Request) {
        throw new Error('Method not implemented.');
    }

}