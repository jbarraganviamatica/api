import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { 
    ConAsientoContableDetCuentaCondInterface, 
    ConAsientoContableDetGetAllInterface, 
    ConAsientoContableDetUpdateTxtDetalleInterface, 
} from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';
import ConAsientoContableDetRepository from "./repository";
import { ConDetTransaccionModel } from "../../../entities/conDetTransaccionModel";
import { NO_ACTUALIZA_REGISTRO } from "../../../globals/seguridad/mensajes";

export default class ConAsientoContableDetComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conAsientoContableDetRepository = new ConAsientoContableDetRepository();

            let condiciones = this.buildCondicionesGetAll(
            objFiltros,
            objPaginacion,
            true
            );
            
            let datosListado = await conAsientoContableDetRepository.getAll(cnx.cnxConsulta, condiciones);

            let arrRegDeb  = datosListado.filter((elem) => elem.valMonedaLocalDebito > 0);
            let arrRegCred = datosListado.filter((elem) => elem.valMonedaLocalCredito > 0);
                
            datosListado = arrRegDeb.concat(arrRegCred);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await conAsientoContableDetRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConAsientoContableDetGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const { codEmpresa, codCabTransaccion } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE con_det_transaccion.cod_empresa = ${ codEmpresa }\n`;
        condiciones += `AND con_det_transaccion.cod_cab_transaccion = '${ codCabTransaccion }'\n`;

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    async getAllByCodCuenta(
        cnx: CnxInterface,
        codEmpresa: number,
        codCuenta: number
    ) {
        return new ConAsientoContableDetRepository().getAllByCodCuenta(cnx.cnxConsulta, codEmpresa, codCuenta);
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }

    async updateTxtDetalle(
        cnx: CnxInterface,
        condiciones: ConAsientoContableDetUpdateTxtDetalleInterface,
    ) {
        try {
            const conDetTransaccionModel              = new ConDetTransaccionModel();
            conDetTransaccionModel.txtDetalle         = condiciones.txtDetalle;
            
            const respActualizar = await new ConAsientoContableDetRepository().updateTxtDetalle(
                cnx.cnxProceso,
                condiciones,
                conDetTransaccionModel
            );
    
            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('det asiento contable'));
    
            return condiciones.codCabTransaccion;
            
        } catch (error) {
            throw error;
        }
    }

    async updateCodCuenta(
        cnx: CnxInterface,
        condiciones: ConAsientoContableDetCuentaCondInterface,
        codCuenta: number,
    ) {
        try {
            const conDetTransaccionModel              = new ConDetTransaccionModel();
            conDetTransaccionModel.codCuenta  = codCuenta;     

            const respActualizar = await new ConAsientoContableDetRepository().updateCodCuenta(
                cnx.cnxProceso,
                condiciones,
                conDetTransaccionModel
            );
    
            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('det asiento contable'));
    
            return condiciones.codCabTransaccion;
            
        } catch (error) {
            throw error;
        }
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