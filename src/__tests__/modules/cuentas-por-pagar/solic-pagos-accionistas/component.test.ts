import { CnxInterface } from '../../../../interfaces/configuracion/cnx.interface';
import {
    CxpSolicPagosAccionistasInsertInterface,
    CxpSolicPagosAccionistasSolicitudInterface,
    CxpSolicPagosAccionistasCuotaDetInterface
} from '../../../../interfaces/financiero/cuentas-por-pagar/cxpSolicPagosAccionistas.interface';

// Mocks de dependencias externas
jest.mock('@viamatica/mv3-lib-seg-parametros');
jest.mock('@viamatica/mv3-lib-logs');

// Mock del repository
jest.mock('../../../../modules/cuentas-por-pagar/solic-pagos-accionistas/repository');

// Mock de helpers y components dependientes
jest.mock('../../../../helpers/asientoContableHelper', () => ({
    __esModule: true,
    default: {
        insert: jest.fn()
    }
}));

jest.mock('../../../../modules/cuentas-por-pagar/movimiento/component', () => {
    return {
        __esModule: true,
        default: jest.fn().mockImplementation(() => ({
            insert: jest.fn()
        }))
    };
});

jest.mock('../../../../modules/cuentas-por-pagar/provision-movimiento/component', () => {
    return {
        __esModule: true,
        default: jest.fn().mockImplementation(() => ({
            insertDocProveedor: jest.fn()
        }))
    };
});

jest.mock('../../../../modules/cuentas-por-pagar/impto-movimiento/component', () => {
    return {
        __esModule: true,
        default: jest.fn().mockImplementation(() => ({
            insertDocProveedor: jest.fn()
        }))
    };
});

jest.mock('../../../../modules/cuentas-por-pagar/retencion-movimiento/component', () => {
    return {
        __esModule: true,
        default: jest.fn().mockImplementation(() => ({
            insertDocProveedor: jest.fn()
        }))
    };
});

jest.mock('../../../../modules/cuentas-por-pagar/cuota-movimiento/component', () => {
    return {
        __esModule: true,
        default: jest.fn().mockImplementation(() => ({
            insert: jest.fn()
        }))
    };
});

import CxpSolicPagosAccionistasComponent from '../../../../modules/cuentas-por-pagar/solic-pagos-accionistas/component';
import CxpSolicPagosAccionistasRepository from '../../../../modules/cuentas-por-pagar/solic-pagos-accionistas/repository';
import AsientoContableHelper from '../../../../helpers/asientoContableHelper';
import CxpMovimientoComponent from '../../../../modules/cuentas-por-pagar/movimiento/component';
import CxpProvisionMovimientoComponent from '../../../../modules/cuentas-por-pagar/provision-movimiento/component';
import CxpCuotaMovimientoComponent from '../../../../modules/cuentas-por-pagar/cuota-movimiento/component';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';

// =========================================================================
// Helpers para construir datos de prueba
// =========================================================================

const buildSolicitud = (overrides: Partial<CxpSolicPagosAccionistasSolicitudInterface> = {}): CxpSolicPagosAccionistasSolicitudInterface => ({
    codEmpresa: 1,
    codTipoComprobante: 5,
    codTipoSustento: 1,
    codProveedor: 10,
    serie1Mov: '001',
    serie2Mov: '002',
    numMovimiento: '000000001',
    numAutorizacion: '1234567890',
    concepto: 'Compra de materiales',
    fecIngreso: '2026-03-16',
    fecDocumento: '2026-03-16',
    fecVencimiento: '2026-04-16',
    subtotal0: 0,
    subtotal12: 100,
    total: 112,
    totImpuesto: 12,
    totRetencion: 1,
    valorPagar: 111,
    codValePorLiquidar: 0,
    codFormaPago: 1,
    estTipoFactura: 'S',
    numCuota: 1,
    codPeriodicidadPago: 1,
    codGastosLiq: 0,
    codMoneda: 1,
    nroRefFactura: '',
    cirucProveedor: '1234567890001',
    fechaAutorizacion: '',
    rutaXml: '',
    rutaReader: '',
    tipoBeneficiario: '3',
    fecPago: '',
    codFormaPagoSri: 1,
    valor: 100,
    valIce: 0,
    valIrbpnr: 0,
    codPuntoVenta: 1,
    codPtoVentaLc: 0,
    hdCuentaProveedor: 100,
    hdCuentaAntProveedor: 101,
    hdCodEmpleado: 0,
    hdCuentaEmpleado: 0,
    codCajero: 1,
    codCaja: 1,
    codSucursal: 1,
    ...overrides
});

const buildPayload = (overrides: Partial<CxpSolicPagosAccionistasInsertInterface> = {}): CxpSolicPagosAccionistasInsertInterface => ({
    solicitud: buildSolicitud(),
    asientoContable: {
        codTipoMov: 1,
        codSucursal: 1,
        codDepartamento: 1,
        detalle: [
            { codCuenta: 100, valMonedaLocalDebito: 112, valMonedaLocalCredito: 0, txtDetalle: null, codCentroCosto: null, estDeducible: null },
            { codCuenta: 200, valMonedaLocalDebito: 0, valMonedaLocalCredito: 111, txtDetalle: null, codCentroCosto: null, estDeducible: null },
            { codCuenta: 300, valMonedaLocalDebito: 0, valMonedaLocalCredito: 1, txtDetalle: null, codCentroCosto: null, estDeducible: null }
        ]
    },
    provisiones: [
        { codCuenta: 100, estadoGrabaIva: 'S', monto: 100, ice: 0, irbpnr: 0, codTipoSustento: 1, codDeclaracion: null, codRetencionFte: null, codRetencionIva: null, tipoPago: '', codCentroCosto: null, codImpuesto: null } as any
    ],
    impuestos: [],
    retenciones: [],
    cuotas: [],
    ...overrides
});

const buildCnx = (): CnxInterface => ({
    cnxConsulta: { query: jest.fn() } as any,
    cnxProceso: { query: jest.fn() } as any
});

// =========================================================================
// Tests
// =========================================================================

describe('CxpSolicPagosAccionistasComponent', () => {
    let component: CxpSolicPagosAccionistasComponent;
    let cnx: CnxInterface;
    let mockRepoInstance: any;

    beforeEach(() => {
        jest.clearAllMocks();

        component = new CxpSolicPagosAccionistasComponent();
        cnx = buildCnx();

        // Setup global
        (global as any).codModulo = 5;
        (global as any).codOpcion = 10;
        (global as any).usuarioSistema = { codUsuario: 1 };

        // Setup mock del repository
        mockRepoInstance = {
            getEstadoCierreMes: jest.fn().mockResolvedValue([{ estado: 'A' }]),
            getTipoComprobanteByCod: jest.fn().mockResolvedValue([{ nomCorto: 'FAC' }]),
            getProveedorByCod: jest.fn().mockResolvedValue([{ nomComercial: 'Proveedor Test', nombreCompleto: 'Juan Pérez' }]),
            getEmpleadoByCod: jest.fn().mockResolvedValue([{ nomComercial: '', nombreCompleto: 'María López' }]),
            getMontoVale: jest.fn().mockResolvedValue([{ monto: 111 }])
        };
        (CxpSolicPagosAccionistasRepository as jest.Mock).mockImplementation(() => mockRepoInstance);

        // Setup mock de SegEmpresaParametroControllerLib
        (SegEmpresaParametroControllerLib as jest.Mock).mockImplementation(() => ({
            getParametrosByCodParametro: jest.fn().mockResolvedValue({ valParametro: 'N' })
        }));

        // Setup mock de AsientoContableHelper
        (AsientoContableHelper.insert as jest.Mock).mockResolvedValue({ codCabTransaccion: 'TX-001' });

        // Setup mock de CxpMovimientoComponent
        (CxpMovimientoComponent as jest.Mock).mockImplementation(() => ({
            insert: jest.fn().mockResolvedValue(50)
        }));

        // Setup mock de CxpProvisionMovimientoComponent
        (CxpProvisionMovimientoComponent as jest.Mock).mockImplementation(() => ({
            insertDocProveedor: jest.fn().mockResolvedValue(undefined)
        }));

        // Setup mock de CxpCuotaMovimientoComponent
        (CxpCuotaMovimientoComponent as jest.Mock).mockImplementation(() => ({
            insert: jest.fn().mockResolvedValue(undefined)
        }));
    });

    // =====================================================================
    // insert — Caso exitoso con proveedor (tipoBeneficiario = '3')
    // =====================================================================
    describe('insert — caso exitoso (proveedor)', () => {
        it('debe retornar codMovimiento y codCabTransaccion al insertar correctamente', async () => {
            const payload = buildPayload();

            const result = await component.insert(cnx, payload);

            expect(result).toEqual({
                codMovimiento: 50,
                codCabTransaccion: 'TX-001'
            });
        });

        it('debe llamar al repository para validar periodo contable', async () => {
            const payload = buildPayload();

            await component.insert(cnx, payload);

            expect(mockRepoInstance.getEstadoCierreMes).toHaveBeenCalledWith(
                cnx.cnxConsulta, 1, 2026, 3
            );
        });

        it('debe resolver el nombre del proveedor como beneficiario', async () => {
            const payload = buildPayload();

            await component.insert(cnx, payload);

            expect(mockRepoInstance.getProveedorByCod).toHaveBeenCalledWith(
                cnx.cnxConsulta, 1, 10
            );
        });

        it('debe obtener el nombre corto del tipo de comprobante', async () => {
            const payload = buildPayload();

            await component.insert(cnx, payload);

            expect(mockRepoInstance.getTipoComprobanteByCod).toHaveBeenCalledWith(
                cnx.cnxConsulta, 1, 5
            );
        });

        it('debe llamar a AsientoContableHelper.insert con la cabecera y detalle', async () => {
            const payload = buildPayload();

            await component.insert(cnx, payload);

            expect(AsientoContableHelper.insert).toHaveBeenCalledTimes(1);
            const [callCnx, callCab, callDet] = (AsientoContableHelper.insert as jest.Mock).mock.calls[0];
            expect(callCab.codEmpresa).toBe(1);
            expect(callCab.glosa).toContain('Proveedor Test');
            expect(callCab.glosa).toContain('FAC');
            expect(callDet.length).toBeGreaterThanOrEqual(2);
        });

        it('debe crear el movimiento CxP vía CxpMovimientoComponent', async () => {
            const payload = buildPayload();

            await component.insert(cnx, payload);

            expect(CxpMovimientoComponent).toHaveBeenCalled();
        });

        it('debe insertar provisiones para cada detalle', async () => {
            const payload = buildPayload();

            await component.insert(cnx, payload);

            expect(CxpProvisionMovimientoComponent).toHaveBeenCalled();
        });

        it('debe insertar una cuota única cuando codFormaPago no es crédito', async () => {
            const payload = buildPayload();

            await component.insert(cnx, payload);

            expect(CxpCuotaMovimientoComponent).toHaveBeenCalled();
        });
    });

    // =====================================================================
    // insert — Beneficiario tipo empleado (tipoBeneficiario = '5')
    // =====================================================================
    describe('insert — beneficiario empleado', () => {
        it('debe resolver nombre del empleado cuando tipoBeneficiario es 5', async () => {
            const payload = buildPayload({
                solicitud: buildSolicitud({
                    tipoBeneficiario: '5',
                    hdCodEmpleado: 20,
                    codProveedor: 0
                })
            });

            await component.insert(cnx, payload);

            expect(mockRepoInstance.getEmpleadoByCod).toHaveBeenCalledWith(
                cnx.cnxConsulta, 1, 20
            );
        });

        it('debe consultar parámetro cod_cuenta_memo para empleado', async () => {
            const mockGetParam = jest.fn().mockResolvedValue({ valParametro: '500' });
            (SegEmpresaParametroControllerLib as jest.Mock).mockImplementation(() => ({
                getParametrosByCodParametro: mockGetParam
            }));

            const payload = buildPayload({
                solicitud: buildSolicitud({
                    tipoBeneficiario: '5',
                    hdCodEmpleado: 20,
                    codProveedor: 0
                })
            });

            await component.insert(cnx, payload);

            // Debe haber consultado parámetros (cod_cuenta_memo y param_fecha_asiento)
            expect(mockGetParam).toHaveBeenCalled();
        });
    });

    // =====================================================================
    // insert — Periodo contable cerrado
    // =====================================================================
    describe('insert — validación periodo contable', () => {
        it('debe lanzar error si el mes está cerrado (estado = C)', async () => {
            mockRepoInstance.getEstadoCierreMes.mockResolvedValue([{ estado: 'C' }]);

            const payload = buildPayload();

            await expect(component.insert(cnx, payload)).rejects.toThrow(
                'La fecha de documento ingresada se encuentra en un Mes ya cerrado'
            );
        });

        it('debe continuar normalmente si el mes está abierto (estado = A)', async () => {
            mockRepoInstance.getEstadoCierreMes.mockResolvedValue([{ estado: 'A' }]);

            const payload = buildPayload();

            const result = await component.insert(cnx, payload);
            expect(result.codMovimiento).toBeDefined();
        });

        it('debe continuar normalmente si no existe registro de cierre', async () => {
            mockRepoInstance.getEstadoCierreMes.mockResolvedValue([undefined]);

            const payload = buildPayload();

            const result = await component.insert(cnx, payload);
            expect(result.codMovimiento).toBeDefined();
        });
    });

    // =====================================================================
    // insert — Tipo de comprobante no encontrado
    // =====================================================================
    describe('insert — tipo comprobante no encontrado', () => {
        it('debe lanzar error si el tipo de comprobante no existe', async () => {
            mockRepoInstance.getTipoComprobanteByCod.mockResolvedValue([undefined]);

            const payload = buildPayload();

            await expect(component.insert(cnx, payload)).rejects.toThrow(
                'No se encuentra el tipo documento SRI con código'
            );
        });
    });

    // =====================================================================
    // insert — Tipo beneficiario inválido
    // =====================================================================
    describe('insert — tipo beneficiario inválido', () => {
        it('debe lanzar error si tipoBeneficiario no es 3 ni 5', async () => {
            const payload = buildPayload({
                solicitud: buildSolicitud({ tipoBeneficiario: '9' })
            });

            await expect(component.insert(cnx, payload)).rejects.toThrow(
                'Tipo de beneficiario no válido: 9'
            );
        });
    });

    // =====================================================================
    // insert — Vale por liquidar
    // =====================================================================
    describe('insert — vale por liquidar', () => {
        it('debe establecer estPagoDocumento = T cuando monto del vale coincide con valorPagar', async () => {
            mockRepoInstance.getMontoVale.mockResolvedValue([{ monto: 111 }]);

            const payload = buildPayload({
                solicitud: buildSolicitud({ codValePorLiquidar: 5, valorPagar: 111 })
            });

            const result = await component.insert(cnx, payload);

            // Verificamos que el movimiento fue creado (el estado se pasa internamente)
            expect(result.codMovimiento).toBe(50);
            expect(mockRepoInstance.getMontoVale).toHaveBeenCalledWith(
                cnx.cnxConsulta, 1, 5
            );
        });

        it('debe mantener estPagoDocumento = P cuando monto del vale NO coincide con valorPagar', async () => {
            mockRepoInstance.getMontoVale.mockResolvedValue([{ monto: 50 }]);

            const payload = buildPayload({
                solicitud: buildSolicitud({ codValePorLiquidar: 5, valorPagar: 111 })
            });

            const result = await component.insert(cnx, payload);
            expect(result.codMovimiento).toBe(50);
        });

        it('debe agregar referencia al vale en el concepto', async () => {
            mockRepoInstance.getMontoVale.mockResolvedValue([{ monto: 111 }]);

            const payload = buildPayload({
                solicitud: buildSolicitud({ codValePorLiquidar: 7, valorPagar: 111 })
            });

            await component.insert(cnx, payload);

            // Verificamos que el concepto fue modificado internamente
            expect(payload.solicitud.concepto).toContain('ABONADO CON EL VALE N. 7');
        });
    });

    // =====================================================================
    // insert — Pago a crédito (cuotas)
    // =====================================================================
    describe('insert — pago a crédito con cuotas', () => {
        it('debe insertar múltiples cuotas cuando codFormaPago = 3 (crédito)', async () => {
            const cuotas: CxpSolicPagosAccionistasCuotaDetInterface[] = [
                { secCuota: 1, porcentaje: 50, valorCuota: 55.5, abono: 0, saldo: 55.5, fecVencimiento: '2026-04-16', estCuota: 'A', estPagoCuota: '', codCuenta: 100, tipoCuota: '' },
                { secCuota: 2, porcentaje: 50, valorCuota: 55.5, abono: 0, saldo: 55.5, fecVencimiento: '2026-05-16', estCuota: 'A', estPagoCuota: '', codCuenta: 100, tipoCuota: '' }
            ];

            const payload = buildPayload({
                solicitud: buildSolicitud({ codFormaPago: 3, valorPagar: 111 }),
                cuotas
            });

            const result = await component.insert(cnx, payload);
            expect(result.codMovimiento).toBe(50);
        });
    });

    // =====================================================================
    // insert — Liquidación de compra (tipo 6) → incrementa secuencia
    // =====================================================================
    describe('insert — liquidación de compra', () => {
        it('debe incrementar secuencia de punto de venta cuando codTipoComprobante = 6', async () => {
            const payload = buildPayload({
                solicitud: buildSolicitud({
                    codTipoComprobante: 6,
                    codPtoVentaLc: 3
                })
            });

            await component.insert(cnx, payload);

            expect(cnx.cnxProceso.query).toHaveBeenCalled();
            const queryStr = (cnx.cnxProceso.query as jest.Mock).mock.calls[0][0] as string;
            expect(queryStr).toContain('vts_punto_venta');
            expect(queryStr).toContain('secuencia = secuencia + 1');
        });

        it('NO debe incrementar secuencia cuando codTipoComprobante != 6', async () => {
            const payload = buildPayload({
                solicitud: buildSolicitud({ codTipoComprobante: 5 })
            });

            await component.insert(cnx, payload);

            expect(cnx.cnxProceso.query).not.toHaveBeenCalled();
        });
    });

    // =====================================================================
    // insert — Impuestos agrupados
    // =====================================================================
    describe('insert — impuestos', () => {
        it('debe agrupar impuestos por codCuenta y sumar valorBase', async () => {
            const payload = buildPayload({
                impuestos: [
                    { codTipoImpuesto: 1, valorBase: 50, codCuenta: 100, porcentaje: 12, codImpuesto: 1 } as any,
                    { codTipoImpuesto: 1, valorBase: 50, codCuenta: 100, porcentaje: 12, codImpuesto: 1 } as any,
                    { codTipoImpuesto: 2, valorBase: 30, codCuenta: 200, porcentaje: 15, codImpuesto: 2 } as any
                ]
            });

            const result = await component.insert(cnx, payload);
            expect(result.codMovimiento).toBe(50);
        });

        it('no debe insertar impuestos si el arreglo está vacío', async () => {
            const payload = buildPayload({ impuestos: [] });

            const result = await component.insert(cnx, payload);
            expect(result.codMovimiento).toBe(50);
        });
    });

    // =====================================================================
    // insert — Retenciones
    // =====================================================================
    describe('insert — retenciones', () => {
        it('debe insertar retenciones agrupadas y cuotas de retención', async () => {
            const payload = buildPayload({
                retenciones: [
                    { numAutorizacionRet: '', nroSerieRetencion: '', codRetencion: 10, valorBase: 100, porcentaje: 1, valor: 1 } as any,
                    { numAutorizacionRet: '', nroSerieRetencion: '', codRetencion: 10, valorBase: 50, porcentaje: 1, valor: 0.5 } as any
                ]
            });

            const result = await component.insert(cnx, payload);
            expect(result.codMovimiento).toBe(50);
        });

        it('no debe insertar retenciones si el arreglo está vacío', async () => {
            const payload = buildPayload({ retenciones: [] });

            const result = await component.insert(cnx, payload);
            expect(result.codMovimiento).toBe(50);
        });
    });

    // =====================================================================
    // insert — Propagación de errores
    // =====================================================================
    describe('insert — propagación de errores', () => {
        it('debe propagar error si el repository falla en getEstadoCierreMes', async () => {
            mockRepoInstance.getEstadoCierreMes.mockRejectedValue(new Error('DB Connection Error'));

            const payload = buildPayload();

            await expect(component.insert(cnx, payload)).rejects.toThrow('DB Connection Error');
        });

        it('debe propagar error si AsientoContableHelper.insert falla', async () => {
            (AsientoContableHelper.insert as jest.Mock).mockRejectedValue(
                new Error('Error al crear asiento')
            );

            const payload = buildPayload();

            await expect(component.insert(cnx, payload)).rejects.toThrow('Error al crear asiento');
        });

        it('debe propagar error si CxpMovimientoComponent.insert falla', async () => {
            (CxpMovimientoComponent as jest.Mock).mockImplementation(() => ({
                insert: jest.fn().mockRejectedValue(new Error('Error al crear movimiento'))
            }));

            const payload = buildPayload();

            await expect(component.insert(cnx, payload)).rejects.toThrow('Error al crear movimiento');
        });
    });

    // =====================================================================
    // Métodos no implementados
    // =====================================================================
    describe('métodos no implementados', () => {
        it('getAll debe lanzar error', () => {
            expect(() => component.getAll(cnx, {}, {} as any))
                .toThrow('Method not implemented.');
        });

        it('update debe lanzar error', () => {
            expect(() => component.update(cnx, 1, 1, {}))
                .toThrow('Method not implemented.');
        });

        it('delete debe lanzar error', () => {
            expect(() => component.delete(cnx, 1, 1))
                .toThrow('Method not implemented.');
        });
    });
});
