export interface BanReimpresionChequeGetAllInterface {
    codEmpresa       : number;
    codBanco         : string;
    nroCuentaBancaria: string;
    nroCheque        : string;
    fecDesde         : string;
    fecHasta         : string;
    order            : string;
    orderBy          : string;
    limit            : number;
    offset           : number;
}

export interface BanReimpresionChequeGetAllByCodMovsBancosInterface {
    codEmpresa  : number;
    codMovBancos: string;
}

export interface BanReimpresionChequeGetAllDatosListInterface {
    codMovBanco           : number;
    nroCheque             : number;
    fecha                 : string;
    fechaReporte          : string;
    codBanco              : number;
    banco                 : string;
    valor                 : number;
    valorReporte          : string;
    valorTexto            : string;
    nomBeneficiario       : string;
    nomBeneficiarioReporte: string;
}