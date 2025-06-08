export interface PersonaDireccionProcesoInterface {
    codSecuenciaDir   ?: number;
    codTipoDir         : string;
    codPais           ?: number;
    codProvincia       : number;
    codCanton          : number;
    codParroquia       : number;
    direccion          : string;
    telefono           : string;
    fax                : string;
    celular            : string;
    direccionReferencia: string;
}

export interface PersonaDireccionInsertInterface {
    codPersona            : number;
    codPais               : number;
    arrObjPersonaDireccion: PersonaDireccionProcesoInterface[];
}

export interface PersonaDireccionHardDeleteInterface {
    codPersona          : number;
    listaCodSecuenciaDir: string;
}