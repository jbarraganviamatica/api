export interface ConAsientoPlantillaDetGetAllInterface {
	codEmpresa       		: number;
    codCabPlantilla  		: string;
    order            		: string;
    orderBy          		: string;
    limit            		: number;
    offset           		: number;
}

export interface ConAsientoPlantillaDetProcesoInterface {
    codEmpresa	        ?   : number;
	codCabPlantilla     ?   : number;
	secDetPlantilla     ?   : number;
	codCuenta               : number;
	valMonedaLocalDebito    : number;
	valMonedaLocalCredito   : number;
	txtDetalle              : string;
}

export interface ConAsientoPlantillaDetClavesInterface {
	codEmpresa				: number;
	codCabPlantilla 		: number;
	secDetPlantilla 		: number;
}