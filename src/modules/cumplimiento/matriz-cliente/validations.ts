import { 
    customValidDecimal12Ent2Dec,
    validFechaNull,
    validId, 
    validIdNull, 
    validNumero, 
    validNumeroMinMax, 
    validOpciones, 
    validTextoBase64, 
    validTextoEmpty,
    validTextoNoEmpty, 
} from '@viamatica/mv3-lib-back-validaciones';
import { Joi } from 'express-validation';
import { personaModel } from './validationsPersona';
import { validarErroresArrObjHelper } from '../../../helpers/joiHelper';
import { objDetalleMatrizEmpleadoBody } from '../matriz-empleado/validations';

export const getAllMatrizClienteValidate = {
    query: Joi.object().keys({
        codCliente          : validIdNull('codCliente'),
        codMatriz           : validIdNull('codMatriz'),
        codNegocioFiduciario: validIdNull('codNegocioFiduciario'),
        numIdentificacion   : validTextoEmpty('numIdentificacion', 13),
        estado              : validOpciones('estado', ['A', 'I', ''], 'A(Activo), I(Inactivo) o vacio'),
        order               : validTextoEmpty('order', 4),
        orderBy             : validTextoEmpty('orderBy', 50),
        limit               : validNumero('limit'),
        offset              : validNumero('offset')
    })
};

export const getByCodMatrizValidate = {
    params: Joi.object().keys({
        codMatriz: validId('codMatriz')
    })
};

export const clienteModel = {
    codEmpresa: validId('cliente.codEmpresa'),
    codTipoCliente   : validNumeroMinMax('cliente.codTipoCliente', 0, 100),
    estCliente       : validOpciones('cliente.estCliente', ['A', 'I'], 'A(Activo) e I(Inactivo)')
};

export const matrizClienteModel = {
    codTipoEstructura                   : validId('matriz.codTipoEstructura'),
    codTipoFideicomiso                  : validId('matriz.codTipoFideicomiso'),
    fecConstitucion                     : validFechaNull('matriz.fecConstitucion'),
    nomBeneficiario                     : validTextoEmpty('matriz.nomBeneficiario', 255),
    tipoIdentificacionBeneficiario      : validOpciones('matriz.tipoIdentificacionBeneficiario', ['R', 'CI', 'PA', 'RN', '06'], 
        'R(RUC), CI(Cédula), PA(Pasaporte), RN(Recién nacido), 06(Identificación del exterior)'),
    numIdentificacionBeneficiario       : validTextoEmpty('matriz.numIdentificacionBeneficiario', 15),
    codTipoEstructuraBeneficiario       : validId('matriz.codTipoEstructuraBeneficiario'),
    codNegocioFiduciario                : validId('matriz.codNegocioFiduciario'),
    estado                              : validOpciones('matriz.estado', ['A', 'I'], 'A(Activo) e I(Inactivo)'),
    calificacionRiesgoSinControles      : customValidDecimal12Ent2Dec('matriz.calificacionRiesgoSinControles'),
    valoracionControlesAplicados        : customValidDecimal12Ent2Dec('matriz.valoracionControlesAplicados'),
    justificacionAlerta                 : validOpciones('matriz.justificacionAlerta', ['S', 'N'], 'S(Si) o N(No)'),
    calificacionRiesgoConControles      : customValidDecimal12Ent2Dec('matriz.calificacionRiesgoConControles'),
    codProcedimientoRecomendado         : validId('matriz.codProcedimientoRecomendado'),
    ingresoMensual                      : customValidDecimal12Ent2Dec('matriz.ingresoMensual'),
    numeroAccionistas                   : validNumero('matriz.numeroAccionistas'),
    numeroAccionistasRepLegal           : validNumero('matriz.numeroAccionistasRepLegal'),
    numeroRepLegal                      : validNumero('matriz.numeroRepLegal'),
    codNivelRiesgoSinControles          : validId('matriz.codNivelRiesgoSinControles'),
    codProcedimientoRecomendadoSinControles  : validId('matriz.codProcedimientoRecomendadoSinControles'),
    codValoracionControlesAplicados          : validId('matriz.codValoracionControlesAplicados'),
    codNivelRiesgoConControles          : validId('matriz.codNivelRiesgoConControles')
};

export const objDetalleMatrizBody = {
    codSeccion      : validId('detalle.codSeccion'),
    tipoCatalogo    : validTextoNoEmpty('detalle.tipoCatalogo', 1),
    codSeccionCatalogo : validIdNull('detalle.codSeccionCatalogo'),
    codCatalogo     : validIdNull('detalle.codCatalogo'),
    codPais         : validIdNull('detalle.codPais'),
    codCiudad       : validIdNull('detalle.codCiudad'),
    codActividad    : validIdNull('detalle.codActividad'),
    valoracion      : customValidDecimal12Ent2Dec('detalle.valoracion'),
    puntaje         : customValidDecimal12Ent2Dec('detalle.puntaje'),
    ponderacion     : customValidDecimal12Ent2Dec('detalle.ponderacion')
};

export const objUpdateDetalleMatrizBody = {
    secDetalle      : validId('detalle.secDetalle'),
    ...objDetalleMatrizBody
};

export const objControlMatrizBody = {
    codControl      : validId('detalle.codControl'),
    valoracion      : customValidDecimal12Ent2Dec('detalle.valoracion'),
    adjunto         : validTextoBase64('detalle.adjunto'),
};

export const insertMatrizClienteValidate = {
    body: Joi.object().keys({
        persona: Joi.object().keys({
            codPersona: validIdNull('persona.codPersona'),
            ...personaModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        cliente: Joi.object().keys({
            codEmpresa: validId('cliente.codEmpresa'),
            codCliente: validIdNull('cliente.codCliente'),
            ...clienteModel
        }).required().messages({
            'any.required' : `"cliente" es requerido`
        }),

        matrizCliente: Joi.object().keys({
           ...matrizClienteModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        arrObjDetalleMatriz: Joi.array().items(objDetalleMatrizBody)
            .required().messages({'any.required' : `"arrObjDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }), 

        arrObjControlMatriz: Joi.array().items(objControlMatrizBody)
            .required().messages({'any.required' : `"arrObjControlMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),  

        infEconomica:  Joi.object().keys({
           ...objDetalleMatrizEmpleadoBody
        }).required().messages({
            'any.required' : `"persona" es requerido`
        })
    })
};

export const updateMatrizClienteValidate = {
    params: Joi.object().keys({
        codMatriz: validId('codMatriz'),
    }),
    body: Joi.object().keys({
        persona: Joi.object().keys({
            codPersona: validId('persona.codPersona'),
            ...personaModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        cliente: Joi.object().keys({
            codEmpresa: validId('cliente.codEmpresa'),
            codCliente: validId('cliente.codCliente'),
            ...clienteModel
        }).required().messages({
            'any.required' : `"cliente" es requerido`
        }),

        matrizCliente: Joi.object().keys({
           ...matrizClienteModel
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        infEconomica:  Joi.object().keys({
           ...objDetalleMatrizEmpleadoBody
        }).required().messages({
            'any.required' : `"persona" es requerido`
        }),

        arrObjIngDetalleMatriz: Joi.array().items(objDetalleMatrizBody)
            .required().messages({'any.required' : `"arrObjIngDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrObjActDetalleMatriz: Joi.array().items(objUpdateDetalleMatrizBody)
            .required().messages({'any.required' : `"arrObjActDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),

        arrObjElimDetalleMatriz: Joi.array().items({
            secDetalle      : validId('secDetalle'),
            codSeccion      : validId('codSeccion'),
        }).required().messages({'any.required' : `"arrObjElimDetalleMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrObjIngControlMatriz: Joi.array().items(objControlMatrizBody)
            .required().messages({'any.required' : `"arrObjControlMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),
        
        arrObjActControlMatriz: Joi.array().items(objControlMatrizBody)
            .required().messages({'any.required' : `"arrObjActControlMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }), 

        arrObjElimControlMatriz: Joi.array()
            .required().messages({'any.required' : `"arrObjElimControlMatriz" es requerido`
            }).error((errors: any) => {
                return validarErroresArrObjHelper(errors);
            }),

    })
};