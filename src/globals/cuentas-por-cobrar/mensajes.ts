export const OBSERVACION_DOC_COBRAR_CHEQUE = (numDocumento: string, nomBanco: string) => 
    `DOC POR COBRAR CHEQUE # ${ numDocumento } ${ nomBanco }`;

export const OBSERVACION_DOC_COBRAR_ANTICIPO = (
    codCliente: number,
    nomCliente: string,
    msj: string
) => `ANTICIPO A ${ nomCliente } - COD.${ codCliente } - ${ msj }`;
