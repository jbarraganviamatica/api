import {
    Router,
    Request,
    Response
} from "express";
import CxpSolicPagosAccionistasController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { insertSolicPagosAccionistasValidate } from "./validations";

const routes                              = Router();
const cxpSolicPagosAccionistasController  = new CxpSolicPagosAccionistasController();
const respEndpointHelper                  = new RespEndpointHelper();

/**
 * @swagger
 * tags:
 *   - name: CXP - Solicitud Pagos Accionistas
 *     description: Gestión de solicitudes de pago a accionistas (Cuentas por Pagar)
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CxpSolicPagosAccionistasSolicitud:
 *       type: object
 *       required:
 *         - codEmpresa
 *         - codTipoComprobante
 *         - serie1Mov
 *         - serie2Mov
 *         - numMovimiento
 *         - concepto
 *         - fecIngreso
 *         - fecDocumento
 *         - fecVencimiento
 *         - subtotal0
 *         - subtotal12
 *         - total
 *         - totImpuesto
 *         - totRetencion
 *         - valorPagar
 *         - codFormaPago
 *         - estTipoFactura
 *         - codMoneda
 *         - tipoBeneficiario
 *         - valor
 *         - codSucursal
 *       properties:
 *         codEmpresa:
 *           type: integer
 *           example: 1
 *         codTipoComprobante:
 *           type: integer
 *           description: "Tipo de comprobante SRI (5=Factura, 6=Liquidación Compra, 10=Dividendos)"
 *           example: 5
 *         codTipoSustento:
 *           type: integer
 *           nullable: true
 *           example: 1
 *         codProveedor:
 *           type: integer
 *           nullable: true
 *           description: "Requerido si tipoBeneficiario = '3'"
 *           example: 10
 *         serie1Mov:
 *           type: string
 *           maxLength: 3
 *           example: "001"
 *         serie2Mov:
 *           type: string
 *           maxLength: 3
 *           example: "002"
 *         numMovimiento:
 *           type: string
 *           maxLength: 9
 *           example: "000000001"
 *         numAutorizacion:
 *           type: string
 *           maxLength: 49
 *           example: "1234567890"
 *         concepto:
 *           type: string
 *           maxLength: 500
 *           example: "Compra de materiales de oficina"
 *         fecIngreso:
 *           type: string
 *           format: date
 *           example: "2026-03-16"
 *         fecDocumento:
 *           type: string
 *           format: date
 *           example: "2026-03-16"
 *         fecVencimiento:
 *           type: string
 *           format: date
 *           example: "2026-04-16"
 *         subtotal0:
 *           type: number
 *           format: double
 *           example: 0
 *         subtotal12:
 *           type: number
 *           format: double
 *           example: 100.00
 *         total:
 *           type: number
 *           format: double
 *           example: 112.00
 *         totImpuesto:
 *           type: number
 *           format: double
 *           example: 12.00
 *         totRetencion:
 *           type: number
 *           format: double
 *           example: 1.00
 *         valorPagar:
 *           type: number
 *           format: double
 *           example: 111.00
 *         codValePorLiquidar:
 *           type: integer
 *           nullable: true
 *           description: "Si > 0 se verifica monto del vale para determinar estado de pago"
 *           example: 0
 *         codFormaPago:
 *           type: integer
 *           description: "1=Contado, 3=Crédito"
 *           example: 1
 *         estTipoFactura:
 *           type: string
 *           enum: ["S", "N"]
 *           example: "S"
 *         numCuota:
 *           type: integer
 *           example: 1
 *         codPeriodicidadPago:
 *           type: integer
 *           nullable: true
 *           example: 1
 *         codGastosLiq:
 *           type: integer
 *           nullable: true
 *           example: 0
 *         codMoneda:
 *           type: integer
 *           example: 1
 *         nroRefFactura:
 *           type: string
 *           maxLength: 50
 *           example: ""
 *         cirucProveedor:
 *           type: string
 *           maxLength: 20
 *           example: "1234567890001"
 *         fechaAutorizacion:
 *           type: string
 *           maxLength: 20
 *           example: ""
 *         rutaXml:
 *           type: string
 *           maxLength: 500
 *           example: ""
 *         rutaReader:
 *           type: string
 *           maxLength: 500
 *           example: ""
 *         tipoBeneficiario:
 *           type: string
 *           enum: ["3", "5"]
 *           description: "3=Proveedor, 5=Empleado"
 *           example: "3"
 *         fecPago:
 *           type: string
 *           maxLength: 20
 *           example: ""
 *         codFormaPagoSri:
 *           type: integer
 *           nullable: true
 *           example: 1
 *         valor:
 *           type: number
 *           format: double
 *           example: 100.00
 *         valIce:
 *           type: number
 *           format: double
 *           example: 0
 *         valIrbpnr:
 *           type: number
 *           format: double
 *           example: 0
 *         codPuntoVenta:
 *           type: integer
 *           nullable: true
 *           example: 1
 *         codPtoVentaLc:
 *           type: integer
 *           nullable: true
 *           description: "Punto de venta para liquidación de compra (tipo 6)"
 *           example: 0
 *         hdCuentaProveedor:
 *           type: integer
 *           nullable: true
 *           example: 100
 *         hdCuentaAntProveedor:
 *           type: integer
 *           nullable: true
 *           example: 101
 *         hdCodEmpleado:
 *           type: integer
 *           nullable: true
 *           description: "Requerido si tipoBeneficiario = '5'"
 *           example: 0
 *         hdCuentaEmpleado:
 *           type: integer
 *           nullable: true
 *           example: 0
 *         codCajero:
 *           type: integer
 *           nullable: true
 *           example: 1
 *         codCaja:
 *           type: integer
 *           nullable: true
 *           example: 1
 *         codSucursal:
 *           type: integer
 *           example: 1
 *
 *     CxpSolicPagosAccionistasAsientoDetalle:
 *       type: object
 *       required:
 *         - codCuenta
 *         - valMonedaLocalDebito
 *         - valMonedaLocalCredito
 *       properties:
 *         codCuenta:
 *           type: integer
 *           example: 100
 *         valMonedaLocalDebito:
 *           type: number
 *           format: double
 *           example: 112.00
 *         valMonedaLocalCredito:
 *           type: number
 *           format: double
 *           example: 0
 *         txtDetalle:
 *           type: string
 *           nullable: true
 *           maxLength: 250
 *           example: null
 *         codCentroCosto:
 *           type: integer
 *           nullable: true
 *           example: null
 *         estDeducible:
 *           type: integer
 *           nullable: true
 *           example: null
 *
 *     CxpSolicPagosAccionistasAsientoContable:
 *       type: object
 *       required:
 *         - codTipoMov
 *         - codSucursal
 *         - detalle
 *       properties:
 *         codTipoMov:
 *           type: integer
 *           example: 1
 *         codSucursal:
 *           type: integer
 *           example: 1
 *         codDepartamento:
 *           type: integer
 *           nullable: true
 *           example: 1
 *         detalle:
 *           type: array
 *           minItems: 1
 *           items:
 *             $ref: '#/components/schemas/CxpSolicPagosAccionistasAsientoDetalle'
 *
 *     CxpSolicPagosAccionistasProvision:
 *       type: object
 *       required:
 *         - codCuenta
 *         - monto
 *       properties:
 *         codCuenta:
 *           type: integer
 *           example: 100
 *         estadoGrabaIva:
 *           type: string
 *           maxLength: 1
 *           example: "S"
 *         monto:
 *           type: number
 *           format: double
 *           example: 100.00
 *         ice:
 *           type: number
 *           format: double
 *           example: 0
 *         irbpnr:
 *           type: number
 *           format: double
 *           example: 0
 *         codTipoSustento:
 *           type: integer
 *           nullable: true
 *           example: 1
 *         codDeclaracion:
 *           type: integer
 *           nullable: true
 *           example: null
 *         codRetencionFte:
 *           type: integer
 *           nullable: true
 *           example: null
 *         codRetencionIva:
 *           type: integer
 *           nullable: true
 *           example: null
 *         tipoPago:
 *           type: string
 *           maxLength: 5
 *           example: ""
 *         codCentroCosto:
 *           type: integer
 *           nullable: true
 *           example: null
 *         codImpuesto:
 *           type: integer
 *           nullable: true
 *           example: null
 *
 *     CxpSolicPagosAccionistasImpuesto:
 *       type: object
 *       required:
 *         - codTipoImpuesto
 *         - valorBase
 *         - codCuenta
 *         - porcentaje
 *         - codImpuesto
 *       properties:
 *         codTipoImpuesto:
 *           type: integer
 *           example: 1
 *         valorBase:
 *           type: number
 *           format: double
 *           example: 100.00
 *         codCuenta:
 *           type: integer
 *           example: 200
 *         porcentaje:
 *           type: number
 *           format: double
 *           example: 12.00
 *         codImpuesto:
 *           type: integer
 *           example: 1
 *
 *     CxpSolicPagosAccionistasRetencion:
 *       type: object
 *       required:
 *         - codRetencion
 *         - valorBase
 *         - porcentaje
 *         - valor
 *       properties:
 *         numAutorizacionRet:
 *           type: string
 *           maxLength: 49
 *           example: ""
 *         nroSerieRetencion:
 *           type: string
 *           maxLength: 20
 *           example: ""
 *         codRetencion:
 *           type: integer
 *           example: 10
 *         valorBase:
 *           type: number
 *           format: double
 *           example: 100.00
 *         porcentaje:
 *           type: number
 *           format: double
 *           example: 1.00
 *         valor:
 *           type: number
 *           format: double
 *           example: 1.00
 *
 *     CxpSolicPagosAccionistasCuota:
 *       type: object
 *       required:
 *         - secCuota
 *         - porcentaje
 *         - valorCuota
 *         - abono
 *         - saldo
 *         - fecVencimiento
 *       properties:
 *         secCuota:
 *           type: integer
 *           example: 1
 *         porcentaje:
 *           type: number
 *           format: double
 *           example: 100
 *         valorCuota:
 *           type: number
 *           format: double
 *           example: 111.00
 *         abono:
 *           type: number
 *           format: double
 *           example: 0
 *         saldo:
 *           type: number
 *           format: double
 *           example: 111.00
 *         fecVencimiento:
 *           type: string
 *           format: date
 *           example: "2026-04-16"
 *         estCuota:
 *           type: string
 *           maxLength: 1
 *           example: "A"
 *         estPagoCuota:
 *           type: string
 *           maxLength: 1
 *           example: ""
 *         codCuenta:
 *           type: integer
 *           nullable: true
 *           example: 100
 *         tipoCuota:
 *           type: string
 *           maxLength: 1
 *           example: ""
 *
 *     CxpSolicPagosAccionistasInsertRequest:
 *       type: object
 *       required:
 *         - solicitud
 *         - asientoContable
 *         - provisiones
 *         - impuestos
 *         - retenciones
 *         - cuotas
 *       properties:
 *         solicitud:
 *           $ref: '#/components/schemas/CxpSolicPagosAccionistasSolicitud'
 *         asientoContable:
 *           $ref: '#/components/schemas/CxpSolicPagosAccionistasAsientoContable'
 *         provisiones:
 *           type: array
 *           minItems: 1
 *           items:
 *             $ref: '#/components/schemas/CxpSolicPagosAccionistasProvision'
 *         impuestos:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CxpSolicPagosAccionistasImpuesto'
 *         retenciones:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CxpSolicPagosAccionistasRetencion'
 *         cuotas:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CxpSolicPagosAccionistasCuota'
 *
 *     CxpSolicPagosAccionistasInsertResponse:
 *       type: object
 *       properties:
 *         msj:
 *           type: string
 *           example: "Transacción Exitosa"
 *         data:
 *           type: object
 *           properties:
 *             codMovimiento:
 *               type: integer
 *               example: 50
 *             codCabTransaccion:
 *               type: string
 *               example: "TX-001"
 *         publicKey:
 *           type: string
 *           example: ""
 *         publicKeyValido:
 *           type: boolean
 *           example: true
 *         tokenValido:
 *           type: boolean
 *           example: true
 *
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         msj:
 *           type: string
 *           example: "La fecha de documento ingresada se encuentra en un Mes ya cerrado, Por favor Revise."
 *         data:
 *           type: object
 *           nullable: true
 *           example: null
 *         publicKey:
 *           type: string
 *           example: ""
 *         publicKeyValido:
 *           type: boolean
 *           example: false
 *         tokenValido:
 *           type: boolean
 *           example: false
 */

/**
 * @swagger
 * /api/financiero/solic-pagos-accionistas:
 *   post:
 *     summary: Registrar solicitud de pago a accionistas
 *     description: |
 *       Crea una solicitud de pago a accionistas o proveedores. El proceso ejecuta los siguientes pasos:
 *
 *       1. Valida que el periodo contable no esté cerrado
 *       2. Resuelve el beneficiario (proveedor o empleado) según `tipoBeneficiario`
 *       3. Obtiene el nombre corto del tipo de comprobante SRI
 *       4. Construye, balancea y crea el asiento contable automático
 *       5. Determina el estado de pago si hay vale por liquidar
 *       6. Calcula el número de cuotas según la forma de pago
 *       7. Crea el movimiento en Cuentas por Pagar
 *       8. Incrementa la secuencia del punto de venta (solo para liquidación de compra, tipo 6)
 *       9. Inserta las provisiones del documento
 *       10. Inserta los impuestos agrupados por cuenta contable
 *       11. Inserta las cuotas de pago
 *       12. Inserta las retenciones y sus cuotas correspondientes
 *     tags:
 *       - CXP - Solicitud Pagos Accionistas
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CxpSolicPagosAccionistasInsertRequest'
 *     responses:
 *       200:
 *         description: Solicitud de pago registrada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CxpSolicPagosAccionistasInsertResponse'
 *       400:
 *         description: Error de validación o regla de negocio
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               periodoCerrado:
 *                 summary: Periodo contable cerrado
 *                 value:
 *                   msj: "La fecha de documento ingresada se encuentra en un Mes ya cerrado, Por favor Revise."
 *                   data: null
 *                   publicKey: ""
 *                   publicKeyValido: false
 *                   tokenValido: false
 *               tipoComprobanteInvalido:
 *                 summary: Tipo de comprobante no encontrado
 *                 value:
 *                   msj: "No se encuentra el tipo documento SRI con código 99."
 *                   data: null
 *                   publicKey: ""
 *                   publicKeyValido: false
 *                   tokenValido: false
 *               beneficiarioInvalido:
 *                 summary: Tipo de beneficiario no válido
 *                 value:
 *                   msj: "Tipo de beneficiario no válido: 9"
 *                   data: null
 *                   publicKey: ""
 *                   publicKeyValido: false
 *                   tokenValido: false
 *       401:
 *         description: Token JWT inválido o ausente
 */

routes.post(
    '/',
    desencriptacionMdw,
    validate(insertSolicPagosAccionistasValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpSolicPagosAccionistasController.insert(req);
            respEndpointHelper.success(
                req,
                res,
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req,
                res,
                CodigoHttpEnum.BadRequest,
                error
            );
        }
    }
);

export default routes;
