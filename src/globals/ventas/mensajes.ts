export const GLOSA_ASIENTO_CONTABLE: string = 'POR ASIENTO CONTABLE';
export const GLOSA_ASIENTO_CONTABLE_ANTICIPO = (
    codCliente: number,
    nomCliente: string,
    msj: string
) => `${ msj } CLIENTE: COD. ${ codCliente } - ${ nomCliente }`;