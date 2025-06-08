import { BanControlChequeEstadoEnum } from "../../../enum/banControlChequeEnum";

export interface BanControlChequeGetAllInterface {
    codEmpresa              : number;
    campoBusqueda           : string;
    codBanco                : number | string;
    estCheque               : string;
    fechaDesde              : string;
    fechaHasta              : string,
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface BanControlChequeClavesInterface {
    codEmpresa              : number;
    codMovBancos           ?: string;
}

export interface BanControlChequeProcesoInterface {
    estCheque              ?: BanControlChequeEstadoEnum;
    fechaEntregaCheque      : string | null;
}

export interface BanControlChequeEntregadoInterface {
    codEmpresa              : number;
    codMovBancos           ?: string;
    arrIngCodMovBan         : string[];
}