import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CajBankTarjetaCreditoRepository from './repository';
import { BanTarjetaCreditoGetBinTarjetaInterface } from "../../../interfaces/bancos/reimpresion-cheque/banTarjetaCredito.interface";

export default class CajBankTarjetaCreditoComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new CajBankTarjetaCreditoRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );   
    }

    getBinTarjeta(
        cnx: CnxInterface,
        objFiltros: BanTarjetaCreditoGetBinTarjetaInterface, 
    ) {
        return new CajBankTarjetaCreditoRepository().getBinTarjeta(
            cnx.cnxConsulta,
            objFiltros,
        );   
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }
}