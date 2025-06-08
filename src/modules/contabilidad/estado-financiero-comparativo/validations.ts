import { Joi } from "express-validation";
import { 
    validId,
    validNumero,
    validOpciones,
    validTextoEmpty
} from "@viamatica/mv3-lib-back-validaciones";

export const getAllEstFinComparativoValidate = {
    query: Joi.object().keys({
        codEmpresa                  : validId('p_cod_empresa'),
        periodoDesde                : validNumero('periodoDesde'),
        periodoHasta                : validNumero('periodoHasta'),
        mesDesde                    : validNumero('mesDesde'),
        mesHasta                    : validNumero('mesHasta'),
        estFinanciero               : validTextoEmpty('estFinanciero', 10),
        estMovimiento               : validTextoEmpty('estMovimiento', 1),
        paramUsuario                : validTextoEmpty('paramUsuario', 20),
        paramBalance                : validTextoEmpty('paramBalance', 5),
        paramChkMostrarCierre       : validOpciones('paramChkMostrarCierre', ['1', ''], '1(omitir asiento cierre anual) o vacío'),
        chkAcumulado                : validOpciones('chkAcumulado', ['1', ''], '1(muestra acumulado del periodo) o vacío'),
        codSucursal                 : validId('codSucursal'),
        numNivel                    : validNumero('numNivel'),
        tipoBalance                 : validTextoEmpty('tipoBalance', 2)
    })
};