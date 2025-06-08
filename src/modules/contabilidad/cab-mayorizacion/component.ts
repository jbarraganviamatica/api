import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import ConCabMayorizacionRepository from "./repository";
import { ConCabMayorizacionObjCondInterface } from "../../../interfaces/financiero/contabilidad/conCabMayorizacion.interface";

export default class ConCabMayorizacionComponent implements ComponentInterface {
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }
    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }

    mayorizacion(
        cnx: CnxInterface,
        objCondiciones: ConCabMayorizacionObjCondInterface   
    ) {
        return new ConCabMayorizacionRepository().mayorizacion(
            cnx.cnxProceso,
            objCondiciones
        );
    }

    desMayorizacion(
        cnx: CnxInterface,
        objCondiciones: ConCabMayorizacionObjCondInterface   
    ) {
        return new ConCabMayorizacionRepository().desMayorizacion(
            cnx.cnxProceso,
            objCondiciones
        );
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }

}