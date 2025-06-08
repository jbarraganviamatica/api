import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { ConEstCuentasClavesInterface, ConEstCuentasContablesGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstCuentasContables.interface';
import EstCuentasContablesRepository from './repository';

export class EstCuentasContablesComponent implements ComponentInterface {

    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    async getAllEstCuentasContables(cnx: CnxInterface, condiciones: ConEstCuentasContablesGetAllInterface) {
        
        try {

            const [ datosListado ] = await new EstCuentasContablesRepository().getAllEstCuentasContables(cnx.cnxProceso, condiciones);

            const codigoCta = datosListado.map(({codCuenta}) => codCuenta)            
            
            const agruparCta = [...new Set(codigoCta)];

            return agruparCta.map((codCuentaItem) => {
                let saldoMovAcum = 0;
                const r = datosListado.reduce((call: any, item: any) => {
                    if(item.codCuenta === codCuentaItem){
                        const saldo = saldoMovAcum + item.valMonedaLocalDebito - item.valMonedaLocalCredito
                        saldoMovAcum = saldo;
                        call.push({...item, saldoMov: Number(saldo.toFixed(2))})

                        const claves: ConEstCuentasClavesInterface = {
                            codEmpresa: item.codEmpresa,
                            codUsuario: item.codUsuario,
                            secDetTransaccion: item.secDetTransaccion
                        }

                        this.updateBySaldo(
                            cnx,
                            claves,
                            saldo
                        );

                    }
                    
                    return call;
                }, [])
                
                return r
            })
        
        } catch (error) {
            throw error;
        }
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error('Method not implemented.');
    }

    async updateBySaldo(
        cnx: CnxInterface,
        objCondiciones: ConEstCuentasClavesInterface,
        saldoMov: number
    ) {
        return await new EstCuentasContablesRepository().updateBySaldo(
            cnx.cnxProceso,
            objCondiciones,
            saldoMov
        );
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error('Method not implemented.');
    }
    
}