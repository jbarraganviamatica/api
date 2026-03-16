import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import {
    CxpSolicPagosAccionistasInsertInterface,
    CxpSolicPagosAccionistasSolicitudInterface,
    CxpSolicPagosAccionistasCuotaDetInterface,
    CxpSolicPagosAccionistasMovimientoInsertInterface
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpSolicPagosAccionistas.interface';
import {
    ConAsientoContableCabProcesoInterface
} from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { ConAsientoContableDetProcesoInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';
import { CxpProvisionMovDocProveedorCuentaInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpProvisionMovimiento.interface';
import { CxpImptoMovDocProveedorInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpImptoMovimiento.interface';
import { CxpRetMovDocProveedorInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpRetMovimientos.interface';
import { CxpCuotaMovimientoProcesoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpCuotaMovimiento.interface';
import { ConTipoAsientoContableEnum } from '../../../enum/conAsientoContableEnum';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import AsientoContableHelper from '../../../helpers/asientoContableHelper';
import CxpMovimientoComponent from '../movimiento/component';
import CxpProvisionMovimientoComponent from '../provision-movimiento/component';
import CxpImptoMovimientoComponent from '../impto-movimiento/component';
import CxpRetencionMovimientoComponent from '../retencion-movimiento/component';
import CxpCuotaMovimientoComponent from '../cuota-movimiento/component';
import CxpSolicPagosAccionistasRepository from './repository';
import { SRI_COD_TIPO_COMPROBANTE_N_C } from '../../../globals/configuracion/environment';

const TOLERANCIA_REDONDEO = 0.604;
const COD_TIPO_BENEFICIARIO_PROVEEDOR = '3';
const COD_TIPO_BENEFICIARIO_EMPLEADO = '5';
const COD_FORMA_PAGO_CREDITO = 3;
const COD_TIPO_COMPROBANTE_LC = 6;
const COD_TIPO_COMPROBANTE_DIV = 10;

export default class CxpSolicPagosAccionistasComponent implements ComponentInterface {

    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    async insert(cnx: CnxInterface, payload: CxpSolicPagosAccionistasInsertInterface) {
        try {
            const {
                solicitud,
                asientoContable,
                provisiones,
                impuestos,
                retenciones,
                cuotas
            } = payload;

            const {
                codEmpresa,
                codTipoComprobante,
                fecDocumento,
                valorPagar,
                tipoBeneficiario,
                codProveedor,
                hdCodEmpleado,
                codValePorLiquidar,
                codFormaPago,
                serie1Mov,
                serie2Mov,
                numMovimiento,
                concepto,
                valor,
                totImpuesto,
                totRetencion,
                codMoneda,
                codCajero,
                codPtoVentaLc,
                codSucursal
            } = solicitud;

            const repository = new CxpSolicPagosAccionistasRepository();

            // 1. Validar que el periodo contable no esté cerrado
            await this.validarPeriodoContable(cnx, repository, codEmpresa, fecDocumento);

            // 2. Resolver nombre del beneficiario
            const { codBeneficiario, nomBeneficiario } = await this.resolverBeneficiario(
                cnx, repository, solicitud
            );

            // 3. Obtener nombre corto del tipo de comprobante para la glosa
            const nomDocumento = await this.obtenerNomCortoTipoComprobante(
                cnx, repository, codEmpresa, codTipoComprobante
            );

            // 4. Construir, balancear y crear asiento contable
            let arrDetAsiento = [...asientoContable.detalle];

            arrDetAsiento = this.balancearAsientoContable(arrDetAsiento);

            const glosa = `${ nomBeneficiario } ${ nomDocumento }/${ serie1Mov }-${ serie2Mov }-${ numMovimiento } ${ concepto }`;

            const totDebe  = Number((valor * 1 + totImpuesto * 1).toFixed(2));
            const totHaber = Number((valorPagar * 1 + totRetencion * 1).toFixed(2));

            const totDebeBalanceado  = totDebe >= totHaber ? totDebe : totHaber;
            const totHaberBalanceado = totDebe >= totHaber ? totDebe : totHaber;

            // Parametrizar fecha del asiento
            const { valParametro: paramFechaAsiento } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                cnx,
                codEmpresa,
                'param_fecha_asiento'
            );

            let fecEmisionAsiento: string;
            if (String(paramFechaAsiento) === 'S') {
                fecEmisionAsiento = solicitud.fecIngreso;
            } else {
                fecEmisionAsiento = fecDocumento;
            }

            const cabAsiento: ConAsientoContableCabProcesoInterface = {
                codEmpresa,
                codTipoMov           : asientoContable.codTipoMov,
                codModulo            : global.codModulo,
                tipoAsientoContable  : ConTipoAsientoContableEnum.Automatico,
                estGrabadoCompleto   : 'A',
                codMoneda,
                totMonedaLocalDebito : totDebeBalanceado,
                totMonedaLocalCredito: totHaberBalanceado,
                codSucursal          : asientoContable.codSucursal,
                codDepartamento      : asientoContable.codDepartamento,
                fecEmision           : fecEmisionAsiento,
                glosa,
                codOpcion            : global.codOpcion,
                codCabTransaccion    : null,
                beneficiario         : null,
                codUsuarioIng        : global.usuarioSistema.codUsuario
            };

            if (totDebeBalanceado !== totHaberBalanceado) {
                throw new Error('No cuadra el asiento contable en sus totales de cabecera');
            }

            const { codCabTransaccion } = await AsientoContableHelper.insert(
                cnx,
                cabAsiento,
                arrDetAsiento
            );

            // 5. Determinar estado de pago del documento (vale por liquidar)
            let estPagoDocumento = 'P';
            if (codValePorLiquidar > 0) {
                const [ datosVale ] = await repository.getMontoVale(
                    cnx.cnxConsulta,
                    codEmpresa,
                    codValePorLiquidar
                );

                if (datosVale && Number(datosVale.monto) === valorPagar) {
                    estPagoDocumento = 'T';
                }

                solicitud.concepto = `${ concepto } ABONADO CON EL VALE N. ${ codValePorLiquidar }`;
            }

            // 6. Determinar número de cuotas
            let numCuota = solicitud.numCuota;
            if (codFormaPago === COD_FORMA_PAGO_CREDITO) {
                numCuota = cuotas.length;
            } else {
                numCuota = 1;
            }

            // 7. Crear movimiento CxP
            const payloadMov: CxpSolicPagosAccionistasMovimientoInsertInterface = {
                codEmpresa,
                codCabTransaccion,
                codTipoComprobante        : solicitud.codTipoComprobante,
                codTipoSustento           : solicitud.codTipoSustento,
                codProveedor              : solicitud.codProveedor,
                serie1Mov,
                serie2Mov,
                numMovimiento,
                numAutorizacion           : solicitud.numAutorizacion,
                concepto                  : solicitud.concepto,
                fecIngreso                : new Date(`${ solicitud.fecIngreso } 00:00:00`),
                fecDocumento              : new Date(`${ fecDocumento } 00:00:00`),
                fecVencimiento            : new Date(`${ solicitud.fecVencimiento } 00:00:00`),
                subtotal0                 : solicitud.subtotal0,
                subtotal12                : solicitud.subtotal12,
                total                     : solicitud.total,
                totImpuesto,
                totRetencion,
                valorPagar,
                codValePorLiquidar,
                codFormaPago,
                estTipoFactura            : solicitud.estTipoFactura,
                numCuota,
                codPeriodicidadPago       : solicitud.codPeriodicidadPago,
                codGastosLiq              : solicitud.codGastosLiq,
                codMoneda,
                nroRefFactura             : solicitud.nroRefFactura,
                cirucProveedor            : solicitud.cirucProveedor,
                fechaAutorizacion         : solicitud.fechaAutorizacion,
                rutaXml                   : solicitud.rutaXml,
                rutaReader                : solicitud.rutaReader,
                tipoBeneficiario,
                fecPago                   : solicitud.fecPago,
                estPagoDocumento,
                codFormaPagoSri           : solicitud.codFormaPagoSri,
                valIce                    : solicitud.valIce,
                valIrbpnr                 : solicitud.valIrbpnr,
                codBeneficiario,
                nomBeneficiario,
                codPuntoVenta             : solicitud.codPuntoVenta,
                codPtoVentaLc,
                codSucursal
            };

            const codMovimiento = await new CxpMovimientoComponent().insert(cnx, payloadMov as any);

            // 8. Incrementar secuencia punto de venta para liquidación de compra (tipo 6)
            if (codTipoComprobante === COD_TIPO_COMPROBANTE_LC) {
                await this.incrementarSecuenciaPuntoVenta(
                    cnx, codEmpresa, codPtoVentaLc, serie1Mov, serie2Mov
                );
            }

            // 9. Insertar provisiones
            await this.insertProvisiones(cnx, codEmpresa, codMovimiento, provisiones);

            // 10. Insertar impuestos (agrupados por cuenta)
            if (impuestos.length > 0) {
                const impuestosAgrupados = this.agruparImpuestos(impuestos);
                await this.insertImpuestos(cnx, codEmpresa, codMovimiento, impuestosAgrupados);
            }

            // 11. Insertar cuotas
            await this.insertCuotas(
                cnx, codEmpresa, codMovimiento, solicitud, cuotas
            );

            // 12. Insertar retenciones y cuotas de retención
            if (retenciones.length > 0) {
                const retencionesAgrupadas = this.agruparRetenciones(retenciones);

                await this.insertRetenciones(
                    cnx, codEmpresa, codMovimiento, retencionesAgrupadas,
                    codCajero, codBeneficiario, fecDocumento
                );

                await this.insertCuotasRetencion(
                    cnx, codEmpresa, codMovimiento, retencionesAgrupadas,
                    solicitud
                );
            }

            return {
                codMovimiento,
                codCabTransaccion
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: number, payload: any) {
        throw new Error('Method not implemented.');
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: number) {
        throw new Error('Method not implemented.');
    }

    // ========================================================================
    // MÉTODOS PRIVADOS
    // ========================================================================

    private async validarPeriodoContable(
        cnx: CnxInterface,
        repository: CxpSolicPagosAccionistasRepository,
        codEmpresa: number,
        fecDocumento: string
    ) {
        const partesFecha = fecDocumento.split('-');
        const anio = Number(partesFecha[0]);
        const mes  = Number(partesFecha[1]);

        const [ rsCierre ] = await repository.getEstadoCierreMes(
            cnx.cnxConsulta,
            codEmpresa,
            anio,
            mes
        );

        if (rsCierre && rsCierre.estado === 'C') {
            throw new Error('La fecha de documento ingresada se encuentra en un Mes ya cerrado, Por favor Revise.');
        }
    }

    private async resolverBeneficiario(
        cnx: CnxInterface,
        repository: CxpSolicPagosAccionistasRepository,
        solicitud: CxpSolicPagosAccionistasSolicitudInterface
    ): Promise<{ codBeneficiario: number; nomBeneficiario: string }> {
        const {
            codEmpresa,
            tipoBeneficiario,
            codProveedor,
            hdCodEmpleado
        } = solicitud;

        let codBeneficiario: number;
        let nomBeneficiario: string;

        switch (tipoBeneficiario) {
            case COD_TIPO_BENEFICIARIO_PROVEEDOR:
                codBeneficiario = codProveedor;

                if (codProveedor) {
                    const [ datosProv ] = await repository.getProveedorByCod(
                        cnx.cnxConsulta,
                        codEmpresa,
                        codProveedor
                    );

                    nomBeneficiario = datosProv?.nomComercial || datosProv?.nombreCompleto || '';
                }
                break;

            case COD_TIPO_BENEFICIARIO_EMPLEADO:
                codBeneficiario = hdCodEmpleado;

                if (hdCodEmpleado) {
                    const [ datosEmp ] = await repository.getEmpleadoByCod(
                        cnx.cnxConsulta,
                        codEmpresa,
                        hdCodEmpleado
                    );

                    nomBeneficiario = datosEmp?.nomComercial || datosEmp?.nombreCompleto || '';
                }

                // Obtener cuenta contable del empleado si es beneficiario tipo 5
                const { valParametro: codCuentaMemo } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'cod_cuenta_memo'
                );

                if (codCuentaMemo) {
                    solicitud.hdCuentaEmpleado = Number(codCuentaMemo);
                }
                break;

            default:
                throw new Error(`Tipo de beneficiario no válido: ${ tipoBeneficiario }`);
        }

        return { codBeneficiario, nomBeneficiario };
    }

    private async obtenerNomCortoTipoComprobante(
        cnx: CnxInterface,
        repository: CxpSolicPagosAccionistasRepository,
        codEmpresa: number,
        codTipoComprobante: number
    ): Promise<string> {
        const [ datosTipoDoc ] = await repository.getTipoComprobanteByCod(
            cnx.cnxConsulta,
            codEmpresa,
            codTipoComprobante
        );

        if (!datosTipoDoc) {
            throw new Error('No se encuentra el tipo documento SRI con código ' + codTipoComprobante + '.');
        }

        return datosTipoDoc.nomCorto;
    }

    private balancearAsientoContable(
        arrDetAsiento: ConAsientoContableDetProcesoInterface[]
    ): ConAsientoContableDetProcesoInterface[] {
        let totalDebe  = 0;
        let totalHaber = 0;

        let cuentaDebeAjuste : number | null = null;
        let cuentaHaberAjuste: number | null = null;

        for (const det of arrDetAsiento) {
            const debe  = Number((Math.round(det.valMonedaLocalDebito * 100) / 100).toFixed(2));
            const haber = Number((Math.round(det.valMonedaLocalCredito * 100) / 100).toFixed(2));

            totalDebe  += debe;
            totalHaber += haber;

            if (debe > 0) {
                cuentaDebeAjuste = det.codCuenta;
            }
            if (haber > 0) {
                cuentaHaberAjuste = det.codCuenta;
            }
        }

        totalDebe  = Number(totalDebe.toFixed(2));
        totalHaber = Number(totalHaber.toFixed(2));

        const diferencia = Math.abs(totalDebe - totalHaber);

        if (diferencia > 0 && diferencia < TOLERANCIA_REDONDEO) {
            if (totalDebe > totalHaber && cuentaHaberAjuste) {
                arrDetAsiento.push({
                    codCuenta            : cuentaHaberAjuste,
                    valMonedaLocalDebito : 0,
                    valMonedaLocalCredito: Number(diferencia.toFixed(2)),
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                });
            } else if (totalHaber > totalDebe && cuentaDebeAjuste) {
                arrDetAsiento.push({
                    codCuenta            : cuentaDebeAjuste,
                    valMonedaLocalDebito : Number(diferencia.toFixed(2)),
                    valMonedaLocalCredito: 0,
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                });
            }
        }

        return arrDetAsiento;
    }

    private async incrementarSecuenciaPuntoVenta(
        cnx: CnxInterface,
        codEmpresa: number,
        codPtoVentaLc: number,
        serie1Mov: string,
        serie2Mov: string
    ) {
        await cnx.cnxProceso.query(
            `
            UPDATE vts_punto_venta
            SET secuencia = secuencia + 1
            WHERE cod_empresa = ${ codEmpresa }
                AND cod_punto_venta = ${ codPtoVentaLc }
                AND serie1 = '${ serie1Mov }'
                AND serie2 = '${ serie2Mov }'
            `
        );
    }

    private async insertProvisiones(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        provisiones: CxpProvisionMovDocProveedorCuentaInterface[]
    ) {
        const cxpProvisionMovimientoComponent = new CxpProvisionMovimientoComponent();

        let secProvision = 1;

        for (const det of provisiones) {
            det.codEmpresa    = codEmpresa;
            det.codMovimiento = codMovimiento;
            det.secProvicion  = secProvision;

            await cxpProvisionMovimientoComponent.insertDocProveedor(cnx, det);
            secProvision++;
        }
    }

    private agruparImpuestos(
        impuestos: CxpImptoMovDocProveedorInterface[]
    ): CxpImptoMovDocProveedorInterface[] {
        const agrupados: Record<string, CxpImptoMovDocProveedorInterface> = {};

        for (const imp of impuestos) {
            const key = String(imp.codCuenta).trim();

            if (agrupados[key]) {
                agrupados[key].valorBase += imp.valorBase;
            } else {
                agrupados[key] = { ...imp };
            }
        }

        return Object.values(agrupados);
    }

    private async insertImpuestos(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        impuestos: CxpImptoMovDocProveedorInterface[]
    ) {
        const cxpImptoMovimientoComponent = new CxpImptoMovimientoComponent();

        let secImpFactura = 1;

        for (const det of impuestos) {
            det.codEmpresa    = codEmpresa;
            det.codMovimiento = codMovimiento;
            det.secImpFactura = secImpFactura;

            await cxpImptoMovimientoComponent.insertDocProveedor(cnx, det);
            secImpFactura++;
        }
    }

    private async insertCuotas(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        solicitud: CxpSolicPagosAccionistasSolicitudInterface,
        cuotas: CxpSolicPagosAccionistasCuotaDetInterface[]
    ) {
        const cxpCuotaMovimientoComponent = new CxpCuotaMovimientoComponent();
        const {
            codFormaPago,
            tipoBeneficiario,
            valorPagar,
            codTipoComprobante,
            hdCuentaProveedor,
            hdCuentaAntProveedor,
            hdCuentaEmpleado,
            fecVencimiento
        } = solicitud;

        if (codFormaPago === COD_FORMA_PAGO_CREDITO) {
            // Pago en cuotas
            let totValorCuota = 0;
            let totSaldo      = 0;

            for (const cuota of cuotas) {
                // Ajustar valores para que no superen valorPagar
                totValorCuota += Number(cuota.valorCuota.toFixed(2));
                let valorCuotaAjustado = cuota.valorCuota;

                if (totValorCuota > valorPagar) {
                    valorCuotaAjustado = Number((cuota.valorCuota - (totValorCuota - valorPagar)).toFixed(3));
                }

                totSaldo += Number(cuota.saldo.toFixed(3));
                let saldoAjustado = cuota.saldo;

                if (totSaldo > valorPagar) {
                    saldoAjustado = Number((cuota.saldo - (totSaldo - valorPagar)).toFixed(3));
                }

                // Cuenta según beneficiario
                let codCuenta: number;
                switch (tipoBeneficiario) {
                    case COD_TIPO_BENEFICIARIO_PROVEEDOR:
                        codCuenta = hdCuentaProveedor;
                        break;
                    case COD_TIPO_BENEFICIARIO_EMPLEADO:
                        codCuenta = hdCuentaEmpleado;
                        break;
                    default:
                        codCuenta = cuota.codCuenta;
                }

                const payloadCuota: CxpCuotaMovimientoProcesoInterface = {
                    codEmpresa,
                    codMovimiento,
                    valorCuota   : Number(valorCuotaAjustado.toFixed(3)),
                    abono        : cuota.abono,
                    saldo        : Number(saldoAjustado.toFixed(3)),
                    fecVencimiento: cuota.fecVencimiento ? new Date(`${ cuota.fecVencimiento } 00:00:00`) : null,
                    estCuota     : cuota.estCuota || 'A',
                    estPagoCuota : cuota.estPagoCuota || '',
                    codCuenta,
                    tipoCuota    : cuota.tipoCuota || '',
                    porcentaje   : cuota.porcentaje,
                    estAprobacion: ''
                };

                await cxpCuotaMovimientoComponent.insert(cnx, payloadCuota);
            }
        } else {
            // Pago único: una sola cuota con el total
            let codCuenta: number;

            switch (tipoBeneficiario) {
                case COD_TIPO_BENEFICIARIO_PROVEEDOR:
                    codCuenta = codTipoComprobante === SRI_COD_TIPO_COMPROBANTE_N_C
                        ? hdCuentaAntProveedor
                        : hdCuentaProveedor;
                    break;
                case COD_TIPO_BENEFICIARIO_EMPLEADO:
                    codCuenta = hdCuentaEmpleado;
                    break;
                default:
                    codCuenta = hdCuentaProveedor;
            }

            const payloadCuota: CxpCuotaMovimientoProcesoInterface = {
                codEmpresa,
                codMovimiento,
                valorCuota   : valorPagar,
                abono        : 0,
                saldo        : valorPagar,
                fecVencimiento: fecVencimiento ? new Date(`${ fecVencimiento } 00:00:00`) : null,
                estCuota     : 'A',
                estPagoCuota : '',
                codCuenta,
                tipoCuota    : '',
                porcentaje   : 100,
                estAprobacion: ''
            };

            await cxpCuotaMovimientoComponent.insert(cnx, payloadCuota);
        }
    }

    private agruparRetenciones(
        retenciones: CxpRetMovDocProveedorInterface[]
    ): CxpRetMovDocProveedorInterface[] {
        const agrupados: Record<string, CxpRetMovDocProveedorInterface> = {};

        for (const ret of retenciones) {
            const key = String(ret.codRetencion).trim();

            if (agrupados[key]) {
                agrupados[key].valorBase += ret.valorBase;
            } else {
                agrupados[key] = { ...ret };
            }
        }

        return Object.values(agrupados);
    }

    private async insertRetenciones(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        retenciones: CxpRetMovDocProveedorInterface[],
        codCajero: number,
        codBeneficiario: number,
        fecDocumento: string
    ) {
        const cxpRetencionMovimientoComponent = new CxpRetencionMovimientoComponent();

        let codSecRetencion = 1;

        for (const det of retenciones) {
            det.codEmpresa      = codEmpresa;
            det.codMovimiento   = codMovimiento;
            det.codSecRetencion = codSecRetencion;

            await cxpRetencionMovimientoComponent.insertDocProveedor(cnx, det);
            codSecRetencion++;
        }
    }

    private async insertCuotasRetencion(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        retenciones: CxpRetMovDocProveedorInterface[],
        solicitud: CxpSolicPagosAccionistasSolicitudInterface
    ) {
        const { codTipoComprobante, fecVencimiento } = solicitud;
        const cxpCuotaMovimientoComponent = new CxpCuotaMovimientoComponent();

        // Verificar parámetro de dividendos accionistas
        let paramDivAccionistas = 'N';
        try {
            const { valParametro } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                cnx,
                codEmpresa,
                'anexo_dividendos_accionistas'
            );
            if (valParametro && String(valParametro).toUpperCase() === 'S') {
                paramDivAccionistas = 'S';
            }
        } catch (_) {
            // Parámetro no existe, se mantiene en 'N'
        }

        for (const ret of retenciones) {
            let valorRetencion = (ret.valorBase * ret.porcentaje) / 100;

            // Para dividendos de accionistas (tipo comprobante 10), el porcentaje ya está como valor
            if (paramDivAccionistas === 'S' && codTipoComprobante === COD_TIPO_COMPROBANTE_DIV) {
                valorRetencion = ret.valorBase * ret.porcentaje;
            }

            valorRetencion = Number(valorRetencion.toFixed(2));

            const payloadCuota: CxpCuotaMovimientoProcesoInterface = {
                codEmpresa,
                codMovimiento,
                valorCuota   : valorRetencion,
                abono        : 0,
                saldo        : valorRetencion,
                fecVencimiento: fecVencimiento ? new Date(`${ fecVencimiento } 00:00:00`) : null,
                estCuota     : '',
                estPagoCuota : '',
                codCuenta    : ret.codRetencion,
                tipoCuota    : 'R',
                porcentaje   : 0,
                estAprobacion: ''
            };

            await cxpCuotaMovimientoComponent.insert(cnx, payloadCuota);
        }
    }

}
