
export interface AfiHistoricoDepreciacionIngresarInterface {
    codEmpresa            : number;
    codActivo             : number;
    codCabDepreciacion    : number;
    fecDepreciacion       : Date;
    valorDepreciacion     : number;
    nroMes                : number;
    valorActivo           : number;
    estadoDepreciacion    : string;
}