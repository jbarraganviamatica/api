import { PersonaFidunegocioProcesoInterface } from "../../seguridad/persona.interface";
import { RolEmpleadoProcesoInterface } from "../nomina/rolEmpleado.interface";
import { CumMatrizEmpleadoDetalleProcesoInterface } from "./cumMatrizEmpleadoDetalle.interface";

export interface CumMatrizEmpleadoGetAllInterface {
    codEmpresa              : number;
    codMatriz               : number | string;
    codEmpleado             : number | string;
    estado                  : string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface CumMatrizEmpleadoProcesoInterface {
    codMatriz?: number;
    nombreRazonSocial: string;
    tipoIdentificacion: string;
    numIdentificacion: string;
    codEmpresa: number;
    estado: string;
    codPersona: number;
    codEmpleado: number;
}

export interface CumMatrizEmpleadoInsertInterface {
    persona: PersonaFidunegocioProcesoInterface;
    empleado: RolEmpleadoProcesoInterface;
    arrObjDetalleMatriz: CumMatrizEmpleadoDetalleProcesoInterface[];
}

export interface CumMatrizProveedorUpdateInterface {
    persona: PersonaFidunegocioProcesoInterface;
    empleado: RolEmpleadoProcesoInterface;
    arrObjIngDetalleMatriz: CumMatrizEmpleadoDetalleProcesoInterface[];
    arrObjActDetalleMatriz: CumMatrizEmpleadoDetalleProcesoInterface[];
    arrObjElimDetalleMatriz: number[];
}
