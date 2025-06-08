export interface ConAnalisisHorizontalGetAllInterface {
    codEmpresa   : number;
    estFinanciero: string;
    anioDesde    : number;
    anioHasta    : number;
    mesDesde     : number;
    mesHasta     : number;
    fecDesdeIni ?: string;
    fecHastaIni ?: string;
    fecDesdeFin ?: string;
    fecHastaFin ?: string;
    codUsuario  ?: number;
}