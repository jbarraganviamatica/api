import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxpAuxiliarProveedoresRepository from './repository';
import { CxpAuxiliarProveedoresGetAllInterface  } from '../../../interfaces/financiero/cuentas-por-pagar/cxpAuxiliarProveedores.interface';

export default class CxpAuxiliarProveedoresComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    async getAllAuxiliarProveedor(
        cnx: CnxInterface,
        condiciones: CxpAuxiliarProveedoresGetAllInterface
    ) {
        const {
            orderBy,
            order,
            limit,
            offset
        } = condiciones;

        condiciones.orderBy = orderBy || 'codigo';
        condiciones.order = order || 'ASC';
        condiciones.limit = (limit > 0) ? limit : 999999;
        condiciones.offset = (offset > 0) ? offset : 0;

        const [ datosListado , total] = await new CxpAuxiliarProveedoresRepository().getAllAuxiliarProveedor(cnx.cnxProceso, condiciones);
        
        let saldo = 0;
        const arrRegistros = datosListado.map((reg: any) => {
            saldo = saldo += reg.debe - reg.haber;
            saldo  = Number(saldo.toFixed(2));
            
            return {
                ...reg,
                saldo
            };
        });
        
        const [ datosSaldos ] = await new CxpAuxiliarProveedoresRepository().getSaldoMovimientos(cnx.cnxProceso, condiciones);
        const [{ cantidad }] = total;

        return {
            registros       : arrRegistros,
            saldos          : datosSaldos,
            totalRegistros  : Number(cantidad)
        };
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }

}