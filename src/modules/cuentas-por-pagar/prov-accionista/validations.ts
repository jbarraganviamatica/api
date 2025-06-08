import { 
    validId,
    customValidPorcentaje,
    validIdNull,
} from "@viamatica/mv3-lib-back-validaciones";
import { customValidDecimal11Ent4Dec } from "@viamatica/mv3-lib-back-validaciones/build/src/utilValidations";

export const provAccionistaModel = {
    codCuenta                 : validIdNull('accionista.codCuenta'),      
	porcentajeParticipacion   : customValidDecimal11Ent4Dec('accionista.porcentajeParticipacion'),
	tipoRetencionFuente       : validIdNull('accionista.tipoRetencionFuente'),
    codCuentaCapitalAsignado  : validIdNull('accionista.codCuentaCapitalAsignado'),
	codTipoBeneficiario       : validIdNull('accionista.codTipoBeneficiario'),
	codTipoDividendo          : validIdNull('accionista.codTipoDividendo'),
}