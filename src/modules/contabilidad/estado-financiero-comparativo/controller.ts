import { Request, Response } from 'express';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import EstFinComparativoComponent from './component';
import { 
    ConEstFinComparativosGetAllInterface, 
    GenerateXlsKeys, 
    GenerateXlsValues
} from '../../../interfaces/financiero/contabilidad/conEstFinComparativos.interface';
import { reportEstadosComparativosXls } from './reporteXls';
import { REPORTE_NO_GENERADO } from '../../../globals/reportes/mensajes';

export default class EstFinComparativoController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
    * @description Lista estados financieron comparativos
    * @param req
    */
    async getAllEstFinComparativo(res: Response, req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload = req.query as unknown as ConEstFinComparativosGetAllInterface;
            
            const datos = await new EstFinComparativoComponent().getAllEstFinComparativo(cnx, payload);
            
            const resp = this.generateXLS(datos, res, req);            
            
            return resp;
        } catch (error) {
            throw error;
        }
    }

    async generateXLS(payload: any, res: Response, req:Request){

        const keys: GenerateXlsKeys[] = []
        const values: GenerateXlsValues[] = []
        const reporte = await reportEstadosComparativosXls(payload[0], res, req)
        
        if(reporte !== undefined){
            return reporte()
        }else{
            throw new Error(REPORTE_NO_GENERADO);
        };
    }

    insert(req: Request) {
        throw new Error('Method not implemented.');
    }

    update(req: Request) {
        throw new Error('Method not implemented.');
    }

    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
} 