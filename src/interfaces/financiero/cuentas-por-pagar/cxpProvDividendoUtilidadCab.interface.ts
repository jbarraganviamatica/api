
export interface CxpProvDividendoUtilidadCabGetAllInterface {
    codEmpresa        : number;
    anio              : string | number;
    estado            : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CxpProvDividendoUtilidadCabProesoInterface {
    codEmpresa          : number;
    estado              : string;
    anio                : string;
    capitalSocial       : string;
    utilidadDistribuir  : string;
    fecEmision          : Date;
  }
  