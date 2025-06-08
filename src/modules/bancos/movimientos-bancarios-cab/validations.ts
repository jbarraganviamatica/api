import { Joi } from "express-validation";
import { validarErroresArrObjHelper } from "../../../helpers/joiHelper";
import { bodyArrObjIngMovBancarioDet } from "../movimientos-bancarios-det/validations";
import { 
    validFechaDesde, 
    validFechaHasta, 
    validId, 
    validNumero, 
    validOpciones, 
    validTextoEmpty, 
    validIdNull, 
    validNumeroNull, 
    validFechaNull,
    customValidDecimal12Ent2Dec,
    validNumeroTextoNoEmptyMinMax,
    validLongId,
    validTextoNoEmpty,
    validFechaNoNull,
    validCheck,
    validNumeroTextoEmptyMinMax
} from '@viamatica/mv3-lib-back-validaciones';
import { ConTipoMovimientoEnum } from "../../../enum/conTipoMovimientoEnum";

export const busquedaAvanzadaMovBancarioValidate = {
    query: Joi.object().keys({
        codEmpresa                  : validId('codEmpresa'),
        codMovBancos                : validNumeroTextoEmptyMinMax('codMovBancos',0, 18),
        tipMovimiento               : validOpciones('tipMovimiento', ['I', 'E', ''], 'I(Ingreso) o I(Egreso) o Todos'),
        codTipoMov                  : validIdNull('codTipoMov'),
        codMaestroBancos            : validIdNull('codMaestroBancos'),
        fechaDesde                  : validFechaDesde('fechaDesde'),
        fechaHasta                  : validFechaHasta('fechaHasta', 'fechaDesde'),
        codPersona                  : validIdNull('codPersona'),
        estMovimiento               : validOpciones('estMovimiento', ['A', 'I', ''], 'A(Activo) o I(Inactivo) o vacío'),
        nroActual                   : validNumeroNull('nroActual'),
        numDocumento                : validTextoEmpty('numDocumento', 10),
        descripcionMovimiento       : validTextoEmpty('descripcionMovimiento', 250),
        codCabTransaccion           : validNumeroTextoEmptyMinMax('codCabTransaccion', 0, 18),
        codCentroCosto              : validIdNull('codCentroCosto'),
        order                       : validTextoEmpty('order', 4),
        orderBy                     : validTextoEmpty('orderBy', 50),
        limit                       : validNumero('limit'),
        offset                      : validNumero('offset')
    })
};

export const getAllEstadoCuentaValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        codBanco            : validId('codBanco'),
        nroCuenta           : validTextoNoEmpty('nroCuenta',15),
        codTipoMov          : validNumeroNull('codTipoMov'),
        fecDesde            : validFechaDesde('fecDesde'),
        fecHasta            : validFechaHasta('fecHasta', 'fecDesde'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getAllDepositosPorAsignarValidate = {
    query: Joi.object().keys({
        codEmpresa          : validId('codEmpresa'),
        campoBusqueda       : validTextoEmpty('campoBusqueda',150),
        codTipoMov          : validNumeroNull('codTipoMov'),
        codBanco            : validIdNull('codBanco'),
        tipoBusqueda        : validOpciones('tipoBusqueda', ['D', 'F'], 'D(Deposito por asiganr) o F(Fecha Asigancion)'),
        fecDesde            : validFechaDesde('fecDesde'),
        fecHasta            : validFechaHasta('fecHasta', 'fecDesde'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodMovBancosValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codMovBancos            : validNumeroTextoNoEmptyMinMax('codMovBancos', 1, 18)
    })
};

export const movBancarioModel = {
    codEmpresa              : validId('codEmpresa'),
    codSucursal             : validId('codSucursal'),
    codTipoMov              : validId('codTipoMov'),
    fecMovimiento           : validFechaNull('fecMovimiento'),
    estMovimiento           : validOpciones('estMovimiento', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
    codMaestroBancos        : validId('codMaestroBancos'),
    estConciliacion         : validOpciones('estConciliacion', ['S', 'N', ''], 'S(Si) o N(NO)'),
    codPersona              : validId('codPersona'),
    numPapeletaDeposito     : validTextoEmpty('numPapeletaDeposito', 10),
    valorMovimiento         : customValidDecimal12Ent2Dec('valorMovimiento'),
    nomBeneficiario         : validTextoEmpty('nomBeneficiario', 250),
    fechaEntregaCheque      : validFechaNull('fechaEntregaCheque'),
    descripcionMovimiento   : validTextoEmpty('descripcionMovimiento', 250)
}

export const insertMovBancarioCabValidate = {
    body: Joi.object().keys({
        cabeceraMov: Joi.object().keys({
            codEmpresa              : validId('codEmpresa'),
            codSucursal             : validId('codSucursal'),
            codTipoMov              : validId('codTipoMov'),
            fecMovimiento           : validFechaNull('fecMovimiento'),
            estMovimiento           : validOpciones('estMovimiento', ['A', 'I', ''], 'A(Activo) o I(Inactivo)'),
            codMaestroBancos        : validId('codMaestroBancos'),
            estConciliacion         : validOpciones('estConciliacion', ['S', 'N', ''], 'S(Si) o N(NO)'),
            codPersona              : validId('codPersona'),
            numPapeletaDeposito     : Joi.alternatives().conditional(Joi.ref('codTipoMov'),{
                not: ConTipoMovimientoEnum.Cheque,
                then: validTextoEmpty('numPapeletaDeposito', 10),
                otherwise: Joi.forbidden()
            }), 
            valorMovimiento         : customValidDecimal12Ent2Dec('valorMovimiento'),
            nomBeneficiario         : Joi.alternatives().conditional(Joi.ref('codTipoMov'),{
                is: ConTipoMovimientoEnum.Cheque,
                then: validTextoEmpty('nomBeneficiario', 250),
                otherwise: Joi.forbidden()
            }),
            fechaEntregaCheque      : Joi.alternatives().conditional(Joi.ref('codTipoMov'),{
                is: ConTipoMovimientoEnum.Cheque,
                then: validFechaNull('fechaEntregaCheque'),
                otherwise: Joi.forbidden()
            }),
            nroActual               : Joi.alternatives().conditional(Joi.ref('codTipoMov'),{
                is: ConTipoMovimientoEnum.Cheque,
                then: validNumeroNull('nroActual'),
                otherwise: Joi.forbidden()
            }),
            descripcionMovimiento   : validTextoEmpty('descripcionMovimiento', 250)
        }).required().messages({
                'any.required' : `"cabeceraMov" es requerido`
        }),

        arrObjIngDetMovBan: Joi.array().items(bodyArrObjIngMovBancarioDet)
            .required().messages({
                'any.required' : `"arrObjIngDetPlantilla" es requerido`
        }).error((errors: any) => {
            return validarErroresArrObjHelper(errors);
        })
    })
};

export const anularMovBancarioValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codMovBancos            : validNumeroTextoNoEmptyMinMax('codMovBancos', 1, 18)
    })
};

export const cargarExcelPlantillaMovBancariosValidate = {
    body: Joi.object().keys({
        codEmpresa  : validId('codEmpresa'),
        codSucursal : validId('codSucursal')
    })
};

export const identificarDepositoValidate = {
    params: Joi.object().keys({
        codEmpresa              : validId('codEmpresa'),
        codMovBancos            : validNumeroTextoNoEmptyMinMax('codMovBancos', 1, 18)
    }),
    body: Joi.object().keys({
        codSucursal        : validId('codSucursal'),
        codDepartamento    : validId('codDepartamento'),
        codCobrador        : validId('codCobrador'),
        codCaja            : validId('codCaja'),
        tipoBeneficiario   : validNumero('tipoBeneficiario'),
        fecAsignacion      : validFechaNoNull('fecAsignacion'),
        concepto           : validTextoEmpty('concepto', 250),
        codBeneficiario    : validId('codBeneficiario'),
        nombreBeneficiario : validTextoEmpty('nombreBeneficiario', 250),
        codCuentaOtros     : validNumeroNull('codCuentaOtros'),
        generarAnticipo    : validCheck('generarAnticipo'),
        valorMovimiento    : customValidDecimal12Ent2Dec('valorMovimiento'),
    })
};