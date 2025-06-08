export interface BanMovBancariaProcesoDetInterface {
    codEmpresa          : number;
    codMovBancos        : string;
    secDetalleBancos    : number;
    codCuenta           : number;
    monto               : number;
    montoh              : number;
    codCentroCosto      : number | null;
    estDeducible       ?: number;

}

export interface BanMovBancariaGetAllInterface {
    codEmpresa          : number;
    codMovBancos        : string;
    order               : string;
    orderBy             : string;
    limit               : number;
    offset              : number; 
}

export interface BanMovBancarioDetProcesoInterface {
    codEmpresa      : number;
	codMovBancos    : string;
	secDetalleBancos: number;
	codCuenta		: number;
	monto           : number | null;
	montoh		    : number;
}