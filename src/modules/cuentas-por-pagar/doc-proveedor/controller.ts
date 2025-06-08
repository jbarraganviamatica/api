import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    CxpDocProveedorGetAllInterface, 
    CxpSaldoDocProveedorGetAllInterface, 
    CxpDocProveedorInsertInterface, 
    CxpDocProveedorClavesInterface,
    CxpDocProveedorProductoInterface,
    CxpDocProveedorCuentaInterface
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpDocProveedor.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpDocProveedorComponent from './component';
import { EntityManager } from 'typeorm';
import { CxpRetMovDocProveedorInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpRetMovimientos.interface";
import CxpRetencionMovimientoComponent from "../retencion-movimiento/component";
import { CxpImptoMovDocProveedorInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpImptoMovimiento.interface';
import CxpImptoMovimientoComponent from "../impto-movimiento/component";
import { CxpProvisionMovDocProveedorCuentaInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpProvisionMovimiento.interface';
import CxpProvisionMovimientoComponent from "../provision-movimiento/component";
import { InvMovimientoDetProcesoInterface } from "../../../interfaces/inventario/invMovimientoDet.interface";
import { InvMovBodegaAnularInterface, InvMovimientoCabProcesoIngInterface, LibMovBodegaValidsInterface } from "../../../interfaces/inventario/invMovimientoCab.interface";
import { 
    ConAsientoContableAnularInterface,
    ConAsientoContableCabProcesoInterface, 
    ConAsientoContableDocProveedorInterface, 
    LibAsientoContableMovBodegaInterface 
} from "../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface";
import { 
    INV_COD_MOTIVO_MOV_COMPRA_PRODUCTOS, 
    SRI_COD_TIPO_COMPROBANTE_FAC, 
    SRI_COD_TIPO_COMPROBANTE_N_C 
} from '../../../globals/configuracion/environment';
import { 
    CxpMovimientoDocProveedorInsertInterface, 
    CxpMovimientoDocProveedorUpdateInterface, 
    CxpMovimientoDocProveedorAnularInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovimiento.interface';
import { GLOSA_ASIENTO_CONTABLE, REGISTRO_ANULADO } from "../../../globals/financiero/mensajes";
import { ConTipoAsientoContableEnum } from "../../../enum/conAsientoContableEnum";
import InventarioHelper from "../../../helpers/inventarioHelper";
import { 
    URL_BODEGA, 
    URL_GET_ALL_DET_DOC_PROVEEDOR_MOVIMIENTO, 
    URL_GET_PRODUCTO_BODEGA 
} from '../../../globals/inventario/urlEndpoints';
import { SegEmpresaParametroControllerLib, SegParametroGeneralControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { ConAsientoContableDetProcesoInterface } from "../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface";
import { NO_EXISTE_REGISTRO, NO_TIENE_DETALLE } from '../../../globals/seguridad/mensajes';
import SriCuentaImpuestoComponent from '../../sri/cuenta-impuesto/component';
import SriCuentaRetencionComponent from "../../sri/cuenta-retencion/component";
import CxpProveedorComponent from '../proveedor/component';
import AsientoContableHelper from "../../../helpers/asientoContableHelper";
import ArchivoHelper from "../../../helpers/archivoHelper";
import { URL_ARCHIVO_BASE64 } from "../../../globals/archivo/urlEndpoints";
import CxpMovimientoComponent from '../movimiento/component';
import MovBodegaHelper from '../../../helpers/movBodegaHelper';
import { CxpDocProveedorFirmaRetencionInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpDocProveedor.interface';
import AutorizacionDocsHelper from '../../../helpers/autorizacionDocsHelper';
import { URL_FIRMAR_RETENCION } from '../../../globals/autorizacion-docs/urlEndpoints';
import InvCabMovimientoComponent from '../../inventario/movimiento-cab/component';
import { InvCabDevolucionClavesInterface, InvCabDevolucionProcesoInterface } from "../../../interfaces/inventario/invDevolucionCab.interface";
import { InvDetDevolucionProcesoInterface } from "../../../interfaces/inventario/invDevolucionDet.interface";
import { getFechaActualHelper } from '../../../helpers/fechasHelper';
import InvCabDevolucionComponent from '../../inventario/devolucion-cab/component';
import InvDetDevolucionComponent from '../../inventario/devolucion-det/component';

export default class CxpDocProveedorController implements ControllerInterface {
    
    /**
     * @description Lista documentos proveedor por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpDocProveedorGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpDocProveedorComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

     /**
     * @description Lista saldos de documento por proveedor por filtros 
     * @param req 
     * @returns array
    */
    getAllSaldo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload                   = req.query as unknown as CxpSaldoDocProveedorGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);
            
            return new CxpDocProveedorComponent().getAllSaldo(
                cnx,
                filtros,
                paginacion
            );

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Lista doc proveedor por cod movimiento
     * @param req 
     * @returns object
     */
    async getByCodMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);

            const [ datosDocProveedor ] = await new CxpDocProveedorComponent().getByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );

            if (!datosDocProveedor)
                throw new Error(NO_EXISTE_REGISTRO('doc proveedor'));
                
            return datosDocProveedor;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresa asiento contable,
     *  ingresa productos en mov bodega (movimiento cab y det, 
     *   actualiza stock / ult costo / costo en inv prod bodega, 
     *   actualiza stock en inv prod lote, ingresa movimiento det lote, 
     *   actualiza stock en inv prod ubicacion) (opcional),
     *  ingresa archivo factura y ride (opcional),
     *  ingresa doc proveedor en cxp movimiento,
     *  ingresa cuentas en cxp provision movimientos,
     *  ingresa impuestos en cxp imp movimientos,
     *  ingresa retenciones en cxp ret movimientos,
     *  firma doc retencion (opcional)
     * @param req 
     * @returns object
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        
        let pasoArchivoFactura = 0,
            pasoArchivoRide    = 0;

        const payload = req.body as CxpDocProveedorInsertInterface;       
            
        const {
            docProveedor,
            asientoContable,
            codBodega,
            archivosB64,
            productos,
            cuentas,
            impuestos,
            retenciones
        } = payload;
        
        const { 
            codEmpresa, 
            tipoFactura,
            fecDocumento,
            serie1Mov,
            serie2Mov,
            numMovimiento
        } = docProveedor;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                
                const { factura, ride } = archivosB64;
                const { codSucursal }   = asientoContable;

                const { detalle: arrDetCuentas, totales: totalesCuentas } = cuentas;

                const { 
                    iva,
                    subtotal0,
                    subtotal12,
                    valIce,
                    total,
                    valIrbpnr 
                } = totalesCuentas;

                const { detalle: arrDetImpuestos, totImpuesto } = impuestos;
                const { detalle: arrDetRetenciones, totRetencion } = retenciones;
                const { detalle: arrDetProductos } = productos;

                let arrDetAsiento: ConAsientoContableDetProcesoInterface[];
                
                if (tipoFactura === 'I') {
                    if (!codBodega)
                        throw new Error(NO_EXISTE_REGISTRO('bodega'));
                        
                    if (arrDetProductos.length === 0)
                        throw new Error(NO_TIENE_DETALLE('productos'));                

                    arrDetAsiento = await this.buildAsientoContableDetProductos(
                        codEmpresa,
                        codBodega,
                        productos
                    );
                } else {
                    if (arrDetCuentas.length === 0)
                        throw new Error(NO_TIENE_DETALLE('cuentas'));

                    arrDetAsiento = this.buildAsientoContableDetCuentas(cuentas);
                }

                arrDetAsiento = await this.buildAsientoContableDet(
                    cnxTran,
                    arrDetAsiento,
                    payload
                );

                const cabAsiento = this.buildAsientoContableCab(docProveedor, asientoContable);

                const { codCabTransaccion } = await AsientoContableHelper.insert(
                    cnxTran,
                    cabAsiento,
                    arrDetAsiento
                );

                docProveedor.codCabTransaccion = codCabTransaccion;

                if (tipoFactura === 'I') {
                    const {
                        cabMovimiento,
                        arrDetMovimiento,
                        asientoContableMovBodega
                    } = await this.buildMovBodegaDocProductos(payload);

                    const objMovBodegaValids:LibMovBodegaValidsInterface = {
                        numInvocAntSecCabAsiento: 0,
                        numInvocAntSecCabMov: 0,
                        realizarTomaInventario: 'S'
                    };

                    const { codCabMovimiento } = await MovBodegaHelper.insert(
                        cnxTran,
                        cabMovimiento,
                        arrDetMovimiento,
                        asientoContableMovBodega,
                        objMovBodegaValids
                    );

                    docProveedor.codMovimientoInv = codCabMovimiento;
                }
                
                if (factura) {
                    const rutaGenerada = await this.insertArchivo(codEmpresa, factura);

                    docProveedor.rutaXml = rutaGenerada;
                    pasoArchivoFactura   = 1;
                }

                if (ride) {
                    const rutaGenerada = await this.insertArchivo(codEmpresa, ride);

                    docProveedor.rutaReader = rutaGenerada;
                    pasoArchivoRide         = 1;
                }
 
                docProveedor.iva          = iva;
                docProveedor.subtotal0    = subtotal0;
                docProveedor.subtotal12   = subtotal12;
                docProveedor.valIce       = valIce;
                docProveedor.valIrbpnr    = valIrbpnr;
                docProveedor.total        = total;
                docProveedor.totImpuesto  = totImpuesto;
                docProveedor.totRetencion = totRetencion;
                docProveedor.codSucursal  = codSucursal;
                
                const codMovimiento = await new CxpMovimientoComponent().insertDocProveedor(cnxTran, docProveedor);

                docProveedor.fecDocumento = fecDocumento;

                const clavesProveedor: CxpDocProveedorClavesInterface = {
                    codEmpresa,
                    codMovimiento
                };
                
                await this.insertCuentasDocProveedor(
                    cnxTran,
                    clavesProveedor,
                    arrDetCuentas
                );
                
                if (arrDetImpuestos.length > 0)
                    await this.insertImpuestosDocProveedor(
                        cnxTran,
                        clavesProveedor,
                        arrDetImpuestos
                    );

                if (arrDetRetenciones.length > 0)
                    await this.insertRetencionesDocProveedor(
                        cnxTran,
                        clavesProveedor,
                        arrDetRetenciones
                    );

                const { txtParametro: prmFirmaDocAutomatic } = await new SegParametroGeneralControllerLib().getParametrosByCodParametro(
                    cnxTran, 
                    'firma_doc_automatic_v3'
                );

                if (prmFirmaDocAutomatic === 'S') {
                    const payloadFirmaRetencion: CxpDocProveedorFirmaRetencionInterface = {
                        codEmpresa,
                        serie : `${ serie1Mov }-${ serie2Mov }`,
                        numero: numMovimiento
                    };

                    AutorizacionDocsHelper.firmarDoc(URL_FIRMAR_RETENCION, payloadFirmaRetencion);
                }
                
                return {
                    codMovimiento
                };
            } catch (error) {
                if (pasoArchivoFactura === 1)
                    await this.hardDeleteArchivo(codEmpresa, docProveedor.rutaXml);
                
                if (pasoArchivoRide === 1)
                    await this.hardDeleteArchivo(codEmpresa, docProveedor.rutaReader);

                throw error;
            }
        });
    }
    
    /**
     * @description Actualiza cxp movimiento,
     *  actualiza inv cab movimiento (opcional)
     * @param req 
     * @returns object
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa    = Number(req.params.codEmpresa);
                const codMovimiento = Number(req.params.codMovimiento);
                const payload       = req.body as CxpMovimientoDocProveedorUpdateInterface;

                await new CxpMovimientoComponent().updateDocProveedor(
                    cnxTran,
                    codEmpresa,
                    codMovimiento,
                    payload
                );
                
                const [ { codMovimientoInv } ] = await new CxpDocProveedorComponent().getByCodMovimiento(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                );

                if (codMovimientoInv) 
                    await new InvCabMovimientoComponent().updateDocProveedor(
                        cnxTran,
                        codEmpresa,
                        codMovimientoInv,
                        payload.concepto
                    );

                return {
                    codMovimiento
                };
            } catch (error) {
                throw error;
            }
        });
    }

    /**
     * @description Anula asiento contable,
     *  actualiza doc proveedor en cxp movimiento,
     *  anula movimiento bodega (opcional),
     *  ingresa devolucion en inv cab y det devolucion (opcional)
     * @param req 
     * @returns object
     */
    anular(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa    = Number(req.params.codEmpresa);
                const codMovimiento = Number(req.params.codMovimiento);
                const codUsuario    = global.usuarioSistema.codUsuario;

                const [ datosDocProveedor ] = await new CxpDocProveedorComponent().getByCodMovimiento(
                    cnxTran,
                    codEmpresa,
                    codMovimiento
                );

                const {
                    codCabTransaccion,
                    codMovimientoInv,
                    estDocumento,
                } = datosDocProveedor;

                if (estDocumento === 'I')
                    throw new Error(REGISTRO_ANULADO);
                
                const payloadAsiento: ConAsientoContableAnularInterface = {
                    codEmpresa,
                    codCabTransaccion,
                    codUsuarioAnu: codUsuario
                };

                const { asientoAnulacion } = await AsientoContableHelper.anular(cnxTran, payloadAsiento);

                const payloadUpdateDoc: CxpMovimientoDocProveedorAnularInterface = {
                    estDocumento: 'I',
                    asientoAnulacion
                };

                await new CxpMovimientoComponent().updateDocProveedor(
                    cnxTran,
                    codEmpresa,
                    codMovimiento,
                    payloadUpdateDoc
                );
                
                if (codMovimientoInv) {
                    const payloadMov: InvMovBodegaAnularInterface = {
                        codEmpresa,
                        codSucursal     : null,
                        codCabMovimiento: codMovimientoInv,
                        codUsuario
                    }; 
                    
                    const asientoContableMov: LibAsientoContableMovBodegaInterface = {
                        realizaAsiento          : false,
                        codModulo               : null,
                        codOpcion               : null,
                        codTipoMov              : null,
                        codMoneda               : null,
                        glosa                   : null,
                        ConCabTransaccionModelMS: null,
                        ConDetTransaccionModelMS: null,
                        ConTipoMovimientoModelMS: null
                    };

                    const objMovBodegaValids:LibMovBodegaValidsInterface = {
                        numInvocAntSecCabAsiento: 0,
                        numInvocAntSecCabMov: 0,
                        realizarTomaInventario: 'S'
                    };
        
                    const { codCabMovimiento: codCabMovimientoAnu } = await MovBodegaHelper.anular(
                        cnxTran,
                        payloadMov,
                        asientoContableMov,
                        objMovBodegaValids
                    ); 

                    const codCabDevolucion = await this.insertCabDevolucion(
                        cnxTran,
                        codEmpresa,
                        datosDocProveedor,
                        asientoAnulacion
                    );

                    const condDevolucion: InvCabDevolucionClavesInterface = {
                        codEmpresa,
                        codCabDevolucion
                    } 

                    await this.insertDetDevolucion(
                        cnxTran,
                        condDevolucion,
                        codMovimientoInv,
                        codCabMovimientoAnu
                    );
                }
                
                return {
                    codMovimiento
                };
            } catch (error) {
                throw error;
            }
        });
    }
    
    delete(req: Request) {
        throw new Error("Method not implemented.");
    }

    private buildAsientoContableCab(
        docProveedor: CxpMovimientoDocProveedorInsertInterface,
        asientoContable: ConAsientoContableDocProveedorInterface
    ) {
        try {
            const {
                codEmpresa,
                codMoneda,
                fecDocumento,
                valorPagar
            } = docProveedor;

            const { 
                codTipoMov,
                codSucursal,
                codDepartamento
            } = asientoContable; 

            const codModulo     = global.codModulo;
            const codOpcion     = global.codOpcion;
            const codUsuarioIng = global.usuarioSistema.codUsuario;
            
            const cabecera: ConAsientoContableCabProcesoInterface = {
                codEmpresa,
                codTipoMov,
                codModulo,
                tipoAsientoContable  : ConTipoAsientoContableEnum.Automatico,
                estGrabadoCompleto   : 'A',
                codMoneda,
                totMonedaLocalDebito : valorPagar,
                totMonedaLocalCredito: valorPagar,
                codSucursal,
                codDepartamento,
                fecEmision           : String(fecDocumento),
                glosa                : GLOSA_ASIENTO_CONTABLE,
                codOpcion,
                codCabTransaccion    : null,
                beneficiario         : null,
                codUsuarioIng
            };

            return cabecera;
        } catch (error) {
            throw error;
        }
    }

    private async buildAsientoContableDetProductos(
        codEmpresa: number,
        codBodega: number,
        productos: CxpDocProveedorProductoInterface
    ) {
        try {
            const { data: { data: datosBodega } } = await InventarioHelper.getByCod(
                URL_BODEGA, 
                codEmpresa,
                codBodega
            );
            
            if (!datosBodega || !datosBodega.codCuenta)
                throw new Error(NO_EXISTE_REGISTRO(`cuenta de bodega ${ codBodega }`));
            
            const { totales: { subtotal } } = productos;

            let arrObjIngDetalle: ConAsientoContableDetProcesoInterface[] = [{
                codCuenta            : datosBodega.codCuenta,
                valMonedaLocalDebito : subtotal,
                valMonedaLocalCredito: 0,
                txtDetalle           : null,
                codCentroCosto       : null,
                estDeducible         : null    
            }];

            return arrObjIngDetalle;
        } catch (error) {
            throw error;
        }
    }

    private buildAsientoContableDetCuentas(cuentas: CxpDocProveedorCuentaInterface) {
        try {
            const { detalle: arrDetCuentas } = cuentas;
            
            let arrObjIngDetalle: ConAsientoContableDetProcesoInterface[] = [];

            for (const det of arrDetCuentas) {
                const { 
                    codCuenta, 
                    monto,
                    codCentroCosto 
                } = det;

                arrObjIngDetalle.push({
                    codCuenta,
                    valMonedaLocalDebito : monto,
                    valMonedaLocalCredito: 0,
                    txtDetalle           : null,
                    codCentroCosto,
                    estDeducible         : null
                });
            }

            return arrObjIngDetalle;
        } catch (error) {
            throw error;
        }
    }

    private async buildAsientoContableDet(
        cnx: CnxInterface,
        arrAsientoDebe: ConAsientoContableDetProcesoInterface[],
        payload: CxpDocProveedorInsertInterface
    ) {
        try {
            const { 
                docProveedor, 
                cuentas,
                impuestos,
                retenciones 
            } = payload;

            const { codEmpresa, codProveedor } = docProveedor;

            const { totales: { subtotal0 } } = cuentas;
            const { totImpuesto } = impuestos;
            const { detalle: detRetenciones, totRetencion } = retenciones;

            let arrObjIngDetalle: ConAsientoContableDetProcesoInterface[];

            arrObjIngDetalle = [ ...arrAsientoDebe ];

            if (totImpuesto > 0) {
                const { valParametro: codImptoIvaCompras } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
                    cnx,
                    codEmpresa,
                    'cod_imp_iva_pagado'
                );

                const [ datosImptoIvaCompras ] = await new SriCuentaImpuestoComponent().getByCodImpuesto(
                    cnx,
                    codEmpresa,
                    codImptoIvaCompras
                );

                if (!datosImptoIvaCompras || !datosImptoIvaCompras.codCuenta)
                    throw new Error(NO_EXISTE_REGISTRO(`cuenta de iva ${ codImptoIvaCompras }`));
                
                const regCtaIva = {
                    codCuenta            : datosImptoIvaCompras.codCuenta,
                    valMonedaLocalDebito : totImpuesto,
                    valMonedaLocalCredito: 0,
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                };
                
                arrObjIngDetalle.push(regCtaIva);
            }

            const sriCuentaRetencionComponent = new SriCuentaRetencionComponent();

            for (const det of detRetenciones) {
                const { codRetencion, valor } = det;

                const [ datosRetencion ] = await sriCuentaRetencionComponent.getByCodRetencion(
                    cnx,
                    codEmpresa,
                    codRetencion
                );

                if (!datosRetencion || !datosRetencion.codCuentaCxp)
                    throw new Error(NO_EXISTE_REGISTRO(`cuenta de retencion ${ codRetencion }`));

                arrObjIngDetalle.push({
                    codCuenta            : datosRetencion.codCuentaCxp,
                    valMonedaLocalDebito : 0,
                    valMonedaLocalCredito: valor,
                    txtDetalle           : null,
                    codCentroCosto       : null,
                    estDeducible         : null
                });
            }

            const [ datosProveedor ] = await new CxpProveedorComponent().getByCodProveedor(
                cnx,
                codEmpresa,
                codProveedor
            );

            if (!datosProveedor || !datosProveedor.codCuenta)
                throw new Error(NO_EXISTE_REGISTRO(`cuenta de proveedor ${ codProveedor }`));

            const totProveedor = Number((subtotal0 + totImpuesto - totRetencion).toFixed(2));
            
            const regProveedor = {
                codCuenta            : datosProveedor.codCuenta,
                valMonedaLocalDebito : 0,
                valMonedaLocalCredito: totProveedor,
                txtDetalle           : null,
                codCentroCosto       : null,
                estDeducible         : null
            };

            arrObjIngDetalle.push(regProveedor);
            
            return arrObjIngDetalle
        } catch (error) {
            throw error;
        }
    }

    private async insertArchivo(codEmpresa: number, archivoB64: string) {
        try {
            const payload = {
                codEmpresa,
                archivo: archivoB64
            };

            const { data: { data: respIngArchivo } } = await ArchivoHelper.insert(URL_ARCHIVO_BASE64, payload);

            return respIngArchivo.nombreArchivo;
        } catch (error) {
            throw error;
        }
    }

    private async hardDeleteArchivo(codEmpresa: number, nombreArchivo: string) {
        try {
            const payload = {
                codEmpresa,
                nombreArchivo
            };

            await ArchivoHelper.hardDelete(URL_ARCHIVO_BASE64, payload);

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async buildMovBodegaDocProductos(payload: CxpDocProveedorInsertInterface) {
        try {
            const {
                docProveedor,
                codBodega,
                productos
            } = payload;

            const {
                codEmpresa,
                codCabTransaccion,
                fecDocumento,
                concepto,
                codProveedor
            } = docProveedor;

            const { detalle: arrDetProductos, totales: totalesProductos } = productos;

            let arrDetMovimiento: InvMovimientoDetProcesoInterface[] = [];
            let secFila = 1;
            
            for (const det of arrDetProductos) {
                arrDetMovimiento.push({
                    secFila,
                    ...det,
                    llegaHoy         : det.cantSolicitada,
                    estDeducible     : null,
                    codLote          : null,
                    cantLlegada      : null,
                    cantPendiente    : null,
                    codCentroCosto   : null,
                    stockActualBodega: null,
                    estUbiProducto   : null,
                    cantUbicada      : null
                });

                secFila++;
            }

            const {
                valIce,
                subtotal,
                valIrbpnr,
                valorIva,
                total
            } = totalesProductos;

            const cabMovimiento: InvMovimientoCabProcesoIngInterface = {
                codEmpresa,
                codCabTransaccion,
                codBodega, 
                tipoMovimiento      : "I",
                codTipoMovimiento   : INV_COD_MOTIVO_MOV_COMPRA_PRODUCTOS,
                fecha               : String(fecDocumento),
                estado              : "A",
                concepto,
                total,
                codUsuario          : global.usuarioSistema.codUsuario, 
                codSucursal         : 0, 
                codDepartamento     : 0,
                codMotivo           : null,
                codProveedor,
                codReferencia       : null, 
                numReferencia       : null,
                descripcion         : null,
                notaMovimientoBodega: null,
                valorMovimiento     : null,
                valIce,
                subtotal,
                valIrbpnr,
                valorIva,
                codTipoIngreso      : null,
                tipoEgreso          : null,
                origen              : null,
                destino             : null,
                codCliente          : null,
                codCabDespacho      : null,
                tipoTransferencia   : null
            };

            const asientoContableMovBodega: LibAsientoContableMovBodegaInterface = {
                realizaAsiento          : false,
                codModulo               : null,
                codOpcion               : null,
                codTipoMov              : null,
                codMoneda               : null,
                glosa                   : null,
                ConCabTransaccionModelMS: null,
                ConDetTransaccionModelMS: null,
                ConTipoMovimientoModelMS: null
            };

            return {
                cabMovimiento,
                arrDetMovimiento,
                asientoContableMovBodega
            };
        } catch (error) {
            throw error;
        }
    }

    private async insertCuentasDocProveedor(
        cnx: CnxInterface,
        clavesProveedor: CxpDocProveedorClavesInterface,
        arrDetCuentas: CxpProvisionMovDocProveedorCuentaInterface[]
    ) {
        try {
            const cxpProvisionMovimientoComponent = new CxpProvisionMovimientoComponent();

            const { codEmpresa, codMovimiento } = clavesProveedor;

            let secProvision = 1;

            for (const det of arrDetCuentas) {
                det.codEmpresa    = codEmpresa;
                det.codMovimiento = codMovimiento;
                det.secProvicion  = secProvision;

                await cxpProvisionMovimientoComponent.insertDocProveedor(cnx, det);
                secProvision++;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertImpuestosDocProveedor(
        cnx: CnxInterface,
        clavesProveedor: CxpDocProveedorClavesInterface,
        arrDetImpuestos: CxpImptoMovDocProveedorInterface[]
    ) {
        try {
            const cxpImptoMovimientoComponent = new CxpImptoMovimientoComponent();

            const { codEmpresa, codMovimiento } = clavesProveedor;
            
            let secImpFactura = 1;

            for (const det of arrDetImpuestos) {
                det.codEmpresa    = codEmpresa;
                det.codMovimiento = codMovimiento;
                det.secImpFactura = secImpFactura;

                await cxpImptoMovimientoComponent.insertDocProveedor(cnx, det);
                secImpFactura++;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertRetencionesDocProveedor(
        cnx: CnxInterface,
        clavesDocProveedor: CxpDocProveedorClavesInterface,
        arrDetRetenciones: CxpRetMovDocProveedorInterface[]
    ) {
        try {
            const cxpRetencionMovimientoComponent = new CxpRetencionMovimientoComponent();

            const { codEmpresa, codMovimiento } = clavesDocProveedor;

            let codSecRetencion = 1;

            for (const det of arrDetRetenciones) {
                det.codEmpresa      = codEmpresa;
                det.codMovimiento   = codMovimiento;
                det.codSecRetencion = codSecRetencion;

                await cxpRetencionMovimientoComponent.insertDocProveedor(cnx, det);
                codSecRetencion++;
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertCabDevolucion(
        cnx: CnxInterface,
        codEmpresa: number,
        datosDocProveedor: any,
        codCabTransaccionAnu: string
    ) {
        try {
            const { 
                codMovimiento,
                codProveedor,
                codTipoComprobante,
                valorPagar,
                serie1Mov,
                serie2Mov,
                numMovimiento,
                codSucursal
            } = datosDocProveedor;

            let codDocSustento: string | null = null;
            let codDocNc      : string | null = null;

            switch (codTipoComprobante) {
                case SRI_COD_TIPO_COMPROBANTE_FAC:
                    codDocSustento = String(codMovimiento);
                    break;
                case SRI_COD_TIPO_COMPROBANTE_N_C:
                    codDocNc = String(codMovimiento);
                    break;
                default:
                    break;
            }

            const payload: InvCabDevolucionProcesoInterface = {
                codEmpresa,
                codCabTransaccion: codCabTransaccionAnu,
                codProveedor,
                codDocSustento,
                fecDevolucion    : new Date(`${ getFechaActualHelper() } 00:00:00`),
                valorMovimiento  : valorPagar,
                numDocSustento   : `${ serie1Mov }-${ serie2Mov }-${ numMovimiento }`,
                descripcion      : '',
                estado           : 'I', 
                codDocNc,
                codSucursal
            };

            const codCabDevolucion = await new InvCabDevolucionComponent().insert(cnx, payload);

            return codCabDevolucion;
        } catch (error) {
            throw error;
        }
    }

    private async insertDetDevolucion(
        cnx: CnxInterface,
        condDevolucion: InvCabDevolucionClavesInterface,
        codCabMovimiento: string,
        codCabMovimientoAnu: string
    ) {
        try {
            const { codEmpresa } = condDevolucion;

            const { data: { data: datosMovDocProveedor } } = await InventarioHelper.getByCod(
                URL_GET_ALL_DET_DOC_PROVEEDOR_MOVIMIENTO,
                codEmpresa,
                codCabMovimiento
            );

            const { detalle: arrDet } = datosMovDocProveedor;

            const invDetDevolucionComponent = new InvDetDevolucionComponent();

            for (const det of arrDet) {
                const {
                    codDetMovimiento,
                    codBodega,
                    codProducto,
                    cantidad,
                    precio,
                    ice,
                    irbpnr,
                    porcDesc,
                    iva
                } = det;

                const condProductoBodega = {
                    codEmpresa,
                    codBodega,
                    codProducto
                };

                const { data: { data: datosProductoBodega } } = await InventarioHelper.getByQueryParams(URL_GET_PRODUCTO_BODEGA, condProductoBodega);
                
                const stockActualBodega = datosProductoBodega ? datosProductoBodega.stock : 0;

                const payload: InvDetDevolucionProcesoInterface = {
                    ...condDevolucion,
                    codDetDevolucion   : codDetMovimiento,
                    codCabMovimiento   : codCabMovimientoAnu,
                    codBodega,
                    codProducto,
                    stockActualBodega,
                    cantSolicitada     : cantidad,
                    cantLlegada        : cantidad,
                    cantDevuelta       : cantidad,
                    costoProd          : precio,
                    ice,
                    irbpnr,
                    porcDescuentos     : porcDesc,
                    estIva             : iva,
                    codMovimientoEgreso: codCabMovimiento
                };

                await invDetDevolucionComponent.insert(cnx, payload);
            }

            return true;
        } catch (error) {
            throw error;
        }
    }
    
}