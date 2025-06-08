import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { CxpAbonoCuota } from "./CxpAbonoCuota";
// import { CxpCuotaMovimiento } from "./CxpCuotaMovimiento";
// import { CxpDetMovimientos } from "./CxpDetMovimientos";
// import { CxpImpMovimientos } from "./CxpImpMovimientos";
// import { CxpMovimientosDivisas } from "./CxpMovimientosDivisas";
// import { SriTipoComprobante } from "./SriTipoComprobante";
// import { SriTipoSustento } from "./SriTipoSustento";
// import { CxpProveedores } from "./CxpProveedores";
// import { CxpProvicionDocumentos } from "./CxpProvicionDocumentos";
// import { CxpProvicionMovimientos } from "./CxpProvicionMovimientos";
// import { CxpRetMovimientos } from "./CxpRetMovimientos";
// import { InvMovimientoCxp } from "./InvMovimientoCxp";

@Index(
  "fk_cxp_movimientos_cxp_forma_pago1_idx",
  ["codEmpresa", "codFormaPago"],
  {}
)
@Index(
  "fk_cxp_movimientos_cxp_periodicidad_pago1_idx",
  ["codEmpresa", "codPeriodicidadPago"],
  {}
)
@Index(
  "fk_cxp_movimientos_cxp_proveedores1_idx",
  ["codEmpresa", "codProveedor"],
  {}
)
@Index("XIF1CXP_MOVIMIENTOS", ["codEmpresa"], {})
@Index("XIF3CXP_MOVIMIENTOS", ["codEmpresa", "codTipoComprobante"], {})
@Index("XIF4CXP_MOVIMIENTOS", ["codEmpresa", "codTipoSustento"], {})
@Index("XIF5CXP_MOVIMIENTOS", ["codEmpresa", "codCabTransaccion"], {})
@Index("XPKCXP_MOVIMIENTOS", ["codEmpresa", "codMovimiento"], { unique: true })
@Entity("cxp_movimientos")
export class CxpMovimientosModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_movimiento",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMovimiento: number;

  @Column("bigint", {
    name: "cod_cab_transaccion"
  })
  codCabTransaccion: string | null;

  @Column("numeric", {
    name: "cod_tipo_comprobante",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoComprobante: number | null;

  @Column("numeric", {
    name: "sec_tipo_movimiento",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secTipoMovimiento: number | null;

  @Column("numeric", {
    name: "cod_tipo_sustento",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoSustento: number | null;

  @Column("numeric", {
    name: "cod_proveedor",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codProveedor: number | null;

  @Column("varchar", { name: "serie1_mov", nullable: true, length: 18 })
  serie1Mov: string | null;

  @Column("varchar", { name: "serie2_mov", nullable: true, length: 18 })
  serie2Mov: string | null;

  @Column("varchar", { name: "num_movimiento", nullable: true, length: 18 })
  numMovimiento: string | null;

  @Column("bigint", {
    name: "asiento_anulacion"
  })
  asientoAnulacion: string | null;

  @Column("varchar", { name: "num_autorizacion", nullable: true, length: 50 })
  numAutorizacion: string | null;

  @Column("varchar", { name: "concepto", nullable: true, length: 400 })
  concepto: string | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("datetime", { name: "fec_documento", nullable: true })
  fecDocumento: Date | null;

  @Column("datetime", { name: "fec_vencimiento", nullable: true })
  fecVencimiento: Date | null;

  @Column("numeric", {
    name: "subtotal0",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  subtotal0: number | null;

  @Column("numeric", {
    name: "subtotal12",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  subtotal12: number | null;

  @Column("numeric", { 
    name: "total", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  total: number | null;

  @Column("numeric", {
    name: "tot_impuesto",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  totImpuesto: number | null;

  @Column("numeric", {
    name: "tot_retencion",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  totRetencion: number | null;

  @Column("numeric", {
    name: "valor_pagar",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorPagar: number | null;

  @Column("char", { name: "est_documento", nullable: true, length: 1 })
  estDocumento: string | null;

  @Column("char", { name: "est_pago_documento", nullable: true, length: 2 })
  estPagoDocumento: string | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("numeric", {
    name: "cod_vale_por_liquidar",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codValePorLiquidar: number | null;

  @Column("char", { name: "genera_ingreso", nullable: true, length: 2 })
  generaIngreso: string | null;

  @Column("numeric", { 
    name: "cod_forma_pago", 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codFormaPago: number;

  @Column("numeric", {
    name: "cod_orden_compra",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codOrdenCompra: number | null;

  @Column("numeric", {
    name: "cod_orden_pago",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codOrdenPago: number | null;

  @Column("char", { name: "est_tipo_factura", nullable: true, length: 1 })
  estTipoFactura: string | null;

  @Column("numeric", {
    name: "num_cuota",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  numCuota: number | null;

  @Column("numeric", { 
    name: "cod_periodicidad_pago", 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codPeriodicidadPago: number;

  @Column("numeric", {
    name: "cod_gastos_liq",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codGastosLiq: number | null;

  @Column("numeric", {
    name: "cod_moneda",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMoneda: number | null;

  @Column("char", {
    name: "tipo_compra",
    nullable: true,
    comment:
      "si es null es x una compra local, si es I es por una importacion.\r\n",
    length: 1,
  })
  tipoCompra: string | null;

  @Column("varchar", { name: "nro_ref_factura", nullable: true, length: 20 })
  nroRefFactura: string | null;

  @Column("varchar", { name: "ciruc_proveedor", nullable: true, length: 13 })
  cirucProveedor: string | null;

  @Column("varchar", { name: "est_aprobacion", nullable: true, length: 2 })
  estAprobacion: string | null;

  @Column("char", {
    name: "est_envio_sri",
    nullable: true,
    comment: "Estado envio facturacion electronica a sri",
    length: 1,
  })
  estEnvioSri: string | null;

  @Column("varchar", { name: "clave_acceso", nullable: true, length: 50 })
  claveAcceso: string | null;

  @Column("varchar", { name: "fecha_autorizacion", nullable: true, length: 40 })
  fechaAutorizacion: string | null;

  @Column("varchar", { name: "ruta_xml", nullable: true, length: 100 })
  rutaXml: string | null;

  @Column("varchar", { name: "ruta_reader", nullable: true, length: 100 })
  rutaReader: string | null;

  @Column("numeric", {
    name: "tipo_beneficiario",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  tipoBeneficiario: number | null;

  @Column("date", { name: "fec_pago", nullable: true })
  fecPago: string | null;

  @Column("numeric", {
    name: "cod_beneficiario",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBeneficiario: number | null;

  @Column("varchar", { name: "nom_beneficiario", nullable: true, length: 100 })
  nomBeneficiario: string | null;

  @Column("numeric", {
    name: "cod_maestro_banco",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMaestroBanco: number | null;

  @Column("varchar", { name: "fec_aprobacion", nullable: true, length: 40 })
  fecAprobacion: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_vale"
  })
  codCabTransaccionVale: string | null;

  @Column("numeric", { 
    name: "iva", 
    nullable: true, 
    precision: 5, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()  
  })
  iva: number | null;

  @Column("numeric", {
    name: "cod_forma_pago_sri",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codFormaPagoSri: number | null;

  @Column("varchar", {
    name: "nivel_aprobacion",
    nullable: true,
    comment: "01: Requiere aprobacion; vacio o null no requiere aprobacion",
    length: 2,
  })
  nivelAprobacion: string | null;

  @Column("numeric", {
    name: "val_ICE",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valIce: number | null;

  @Column("numeric", {
    name: "val_IRBPNR",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valIrbpnr: number | null;

  @Column("numeric", {
    name: "cod_punto_venta",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codPuntoVenta: number | null;

  @Column("date", { name: "fec_retencion", nullable: true })
  fecRetencion: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_pago_ret"
  })
  codCabTransaccionPagoRet: string | null;

  @Column("text", {
    name: "codigos_ordenes_compra",
    nullable: true,
    comment:
      "Codigos de ordenes de compras facturadas en el nuevo proceso de oc",
  })
  codigosOrdenesCompra: string | null;

  @Column("numeric", {
    name: "cod_punto_venta_lc",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codPuntoVentaLc: number | null;

  @Column("numeric", {
    name: "cod_sucursal",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSucursal: number | null;

  @Column("bigint", {
    name: "cod_movimiento_inv"
  })
  codMovimientoInv: string | null;

  @Column("numeric", {
    name: "cod_persona",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codPersona: number | null;

  @Column("char", { name: "tipo_factura", nullable: true, length: 1 })
  tipoFactura: string | null;

  // @OneToMany(
  //   () => CxpAbonoCuota,
  //   (cxpAbonoCuota) => cxpAbonoCuota.cxpMovimientos
  // )
  // cxpAbonoCuotas: CxpAbonoCuota[];

  // @OneToMany(
  //   () => CxpCuotaMovimiento,
  //   (cxpCuotaMovimiento) => cxpCuotaMovimiento.cxpMovimientos
  // )
  // cxpCuotaMovimientos: CxpCuotaMovimiento[];

  // @OneToMany(
  //   () => CxpDetMovimientos,
  //   (cxpDetMovimientos) => cxpDetMovimientos.cxpMovimientos
  // )
  // cxpDetMovimientos: CxpDetMovimientos[];

  // @OneToMany(
  //   () => CxpImpMovimientos,
  //   (cxpImpMovimientos) => cxpImpMovimientos.cxpMovimientos
  // )
  // cxpImpMovimientos: CxpImpMovimientos[];

  // @OneToMany(
  //   () => CxpMovimientosDivisas,
  //   (cxpMovimientosDivisas) => cxpMovimientosDivisas.codMovimiento2
  // )
  // cxpMovimientosDivisas: CxpMovimientosDivisas[];

  // @ManyToOne(
  //   () => SriTipoComprobante,
  //   (sriTipoComprobante) => sriTipoComprobante.cxpMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   {
  //     name: "cod_tipo_comprobante",
  //     referencedColumnName: "codTipoComprobante",
  //   },
  // ])
  // sriTipoComprobante: SriTipoComprobante;

  // @ManyToOne(
  //   () => SriTipoSustento,
  //   (sriTipoSustento) => sriTipoSustento.cxpMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_tipo_sustento", referencedColumnName: "codTipoSustento" },
  // ])
  // sriTipoSustento: SriTipoSustento;

  // @ManyToOne(
  //   () => CxpProveedores,
  //   (cxpProveedores) => cxpProveedores.cxpMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_proveedor", referencedColumnName: "codProveedor" },
  // ])
  // cxpProveedores: CxpProveedores;

  // @OneToMany(
  //   () => CxpProvicionDocumentos,
  //   (cxpProvicionDocumentos) => cxpProvicionDocumentos.cxpMovimientos
  // )
  // cxpProvicionDocumentos: CxpProvicionDocumentos[];

  // @OneToMany(
  //   () => CxpProvicionMovimientos,
  //   (cxpProvicionMovimientos) => cxpProvicionMovimientos.cxpMovimientos
  // )
  // cxpProvicionMovimientos: CxpProvicionMovimientos[];

  // @OneToMany(
  //   () => CxpRetMovimientos,
  //   (cxpRetMovimientos) => cxpRetMovimientos.cxpMovimientos
  // )
  // cxpRetMovimientos: CxpRetMovimientos[];

  // @OneToMany(
  //   () => InvMovimientoCxp,
  //   (invMovimientoCxp) => invMovimientoCxp.cxpMovimientos
  // )
  // invMovimientoCxps: InvMovimientoCxp[];
}
