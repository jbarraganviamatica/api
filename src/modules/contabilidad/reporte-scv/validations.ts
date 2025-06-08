import { Joi } from 'express-validation';
import { validId, validFechaNoNull } from '@viamatica/mv3-lib-back-validaciones';

export const reporteSCVModel = {
    codEmpresa: validId('codEmpresa'),
    fecCorte  : validFechaNoNull('fecCorte')
};

export const getAllReporteSCVValidate = {
    params: Joi.object().keys({
        fecCorte: validFechaNoNull('fecCorte')
    })
};

export const getAllCumplimientoValidate = {
    params: Joi.object().keys({
        ...reporteSCVModel
    })
};

export const cargarExcelReporteSCVValidate = {
    body: Joi.object().keys({
        codEmpresa: validId('codEmpresa')
    })
};

export const procesarReporteSCVValidate = {
    body: Joi.object().keys({
        ...reporteSCVModel
    })
};