export interface ConfHistoricoIvaProcesoInterface {
    codHistoricoIva             : number;
    codImpuesto                 : number;
    fechaDesde                  : string;
    fechaHasta                  : string;
    porcentajeIva               : number;
    estado                      : string;
    ajusteTemporal             ?: string;
}
