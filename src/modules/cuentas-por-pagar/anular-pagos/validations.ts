import { 
    validId, 
    validTextoEmpty, 
    validNumero, 
    validOpciones,
    validFechaDesde,
    validFechaHasta,
    validIdNull,
    validNumeroTextoEmptyMinMax,
    customValidDecimal10Ent4Dec,
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';

export const getAllAnulacionPagosValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        campoBusqueda     : validTextoEmpty('campoBusqueda',255),
        tipoBeneficiario  : validOpciones('tipoBeneficiario', ['3', '5', ''], '3(Proveedor), 5(Empleado) o vacío'),
        codBeneficiario   : validIdNull('codBeneficiario'),
        tipoFecha         : validOpciones('tipoFecha', ['FD', 'FV', 'FC'], 'FD(Por fecha de documento), FV(Por fecha de vencimiento) FC(Por fecha de cancelacion)'),
        fecDesde          : validFechaDesde('fecDesde'),
        fecHasta          : validFechaHasta('fecHasta', 'fecDesde'),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};

export const getAllPagosAnuladosValidate = {
    query: Joi.object().keys({
        codEmpresa        : validId('codEmpresa'),
        tipoBeneficiario  : validOpciones('tipoBeneficiario', ['3', '5', ''], '3(Proveedor), 5(Empleado) o vacío'),
        codBeneficiario   : validIdNull('codBeneficiario'),
        fecDesde          : validFechaDesde('fecDesde'),
        fecHasta          : validFechaHasta('fecHasta', 'fecDesde'),
        order             : validTextoEmpty('order', 4),
        orderBy           : validTextoEmpty('orderBy', 50),
        limit             : validNumero('limit'),
        offset            : validNumero('offset')
    })
};

export const anularPagoValidate = {
    body: Joi.object().keys({
        codEmpresa       : validId('codEmpresa'),
        codMovimiento    : validId('codMovimiento'),     
        secCuota         : validId('secCuota'), 
        secAbono         : validId('secAbono'), 
        codCabTransaccion: validNumeroTextoEmptyMinMax('codCabTransaccion',1,18), 
        valorAbono       : customValidDecimal10Ent4Dec('secCuota'), 
    })
};
