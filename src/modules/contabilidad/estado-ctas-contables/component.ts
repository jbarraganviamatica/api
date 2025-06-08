import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { ConEstadoCtasContablesGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstadoCtasContables.interface';
import ConEstadoCtasContablesRepository from './repository';

export default class ConEstadoCtasContablesComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    async getAllByCondiciones(cnx: CnxInterface, objFiltros: any) {
        try {
            const conEstadoCtasContablesRepository = new ConEstadoCtasContablesRepository();

            const condiciones = this.buildCondicionesGetAllByCondiciones(objFiltros);

            const arrSaldosActuales = await conEstadoCtasContablesRepository.getAllByCondiciones(cnx.cnxConsulta, condiciones);

            let { saldoAnterior } = await this.getSaldoAnterior(cnx, objFiltros);
            
            const arrRegistros = arrSaldosActuales.map((reg: any) => {
                let saldo = saldoAnterior + reg.totalDebito - reg.totalCredito;
                saldo     = Number(saldo.toFixed(2));

                return {
                    ...reg,
                    saldo
                };
            });

            return {
                registros: arrRegistros
            };
        } catch (error) {
            throw error;
        }
    }

    buildCondicionesGetAllByCondiciones(objFiltros: ConEstadoCtasContablesGetAllInterface) {
        const {
            codEmpresa,
            codCuenta,
            fecDesde,
            fecHasta,
            codTipoMov,
            codSucursal,
            mostrarAsientosManuales
        } = objFiltros;

        let condiciones = `WHERE cab_transac.cod_empresa = ${ codEmpresa }\n`;

        condiciones += (codCuenta !== 'null') ? `AND plan_cuenta.cod_cuenta = ${ codCuenta }\n` : '';
        condiciones += `AND cab_transac.fec_emision BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;
        condiciones += (codTipoMov !== 'null') ? `AND cab_transac.cod_tipo_mov = ${ codTipoMov }\n` : '';
        condiciones += (codSucursal !== 'null') ? `AND cab_transac.cod_sucursal = ${ codSucursal }\n` : '';
        condiciones += (mostrarAsientosManuales == 1) ? `AND cab_transac.tipo_asiento_contable = 'M'\n` : '';

        return condiciones;
    }

    async getSaldoAnterior(cnx: CnxInterface, objFiltros: ConEstadoCtasContablesGetAllInterface) {
        try {
            const {
                codEmpresa,
                codCuenta,
                fecDesde,
                codTipoMov,
                codSucursal,
                mostrarAsientosManuales
            } = objFiltros;

            let condiciones = `WHERE cab_transac.cod_empresa = ${ codEmpresa }\n`;

            condiciones += (codCuenta !== 'null') ? `AND plan_cuenta.cod_cuenta = ${ codCuenta }\n` : '';
            condiciones += `AND cab_transac.fec_emision < '${ fecDesde }'\n`;
            condiciones += (codTipoMov !== 'null') ? `AND cab_transac.cod_tipo_mov = ${ codTipoMov }\n` : '';
            condiciones += (codSucursal !== 'null') ? `AND cab_transac.cod_sucursal = ${ codSucursal }\n` : '';
            condiciones += (mostrarAsientosManuales == 1) ? `AND cab_transac.tipo_asiento_contable = 'M'\n` : '';

            const [ registros ] = await new ConEstadoCtasContablesRepository().getSaldoAnterior(cnx.cnxConsulta, condiciones);
            
            return registros;
        } catch (error) {
            throw error;
        }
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