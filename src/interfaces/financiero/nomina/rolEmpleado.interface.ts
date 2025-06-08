export interface RolEmpleadoProcesoInterface {
    codEmpleado     : number;
    codEmpresa      : number;
    codDepartamento : number;
    codTipoSangre   : number;
    codPersona      : number;
    codCargo        : number;
    sueldoBasico    : string;
    estEmpleado     : string;
}

export interface RolEmpleadoUpdateInterface {
    codDepartamento : number;
    codTipoSangre   : number;
    codPersona      : number;
    codCargo        : number;
    sueldoBasico    : string;
    estEmpleado     : string;
}