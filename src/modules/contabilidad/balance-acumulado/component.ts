import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { ConBalanceAcumuladoGetAllInterface } from '../../../interfaces/financiero/contabilidad/conBalanceAcumulado.interface';
import ConBalanceAcumuladoRepository from './repository';

export default class ConBalanceAcumuladoComponent implements ComponentInterface {

    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    async getAllByCondiciones(cnx: CnxInterface, condiciones: ConBalanceAcumuladoGetAllInterface) {
        try {
            condiciones.codUsuario = global.usuarioSistema.codUsuario;

            const [ arrSaldosCuentas ] = await new ConBalanceAcumuladoRepository().getAllByCondiciones(cnx.cnxProceso, condiciones);
            
            const arrAcumCuentas = arrSaldosCuentas.reduce((arrFinal: any, cuentaActual: any) => {

                const cuentaEncontrada = arrFinal.find((cuenta: any) => cuenta.codCuenta === cuentaActual.codCuenta);

                if (!cuentaEncontrada)
                    arrFinal.push({ 
                        codCuenta: cuentaActual.codCuenta,
                        acum     : cuentaActual.saldo
                    });
                else {
                    cuentaEncontrada.acum += cuentaActual.saldo;
                    cuentaEncontrada.acum =  Number(cuentaEncontrada.acum.toFixed(2));
                }

                return arrFinal;
            }, []);
            
            return {
                registros: {
                    arrSaldosCuentas,
                    arrAcumCuentas
                }
            };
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