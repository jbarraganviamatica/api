import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Index("cxc_doc_cobrar_ibfk_2", ["codEmpresa", "codCabFactura"], {})
@Index("fk_cxc_doc_cobrar_cxc_motivos_mov1_idx", ["codEmpresa", "motivo"], {})
@Index(
  "fk_cxc_doc_cobrar_vts_cab_factura1_idx",
  ["codEmpresa", "codCabFactura"],
  {}
)
@Index("FK_REPORTE_VENTAS", ["codEmpresa", "codTipoMov", "numIngreso"], {})
@Index(
  "FK_REPORTE_VENTASDOS",
  ["codEmpresa", "codTipoMov", "numIngreso", "motivo"],
  {}
)
@Index(
  "idx_ats",
  ["codEmpresa", "puntoEmision", "puntoVenta", "numSecuencia"],
  {}
)
@Index(
  "idx_estado_cuenta",
  ["codEmpresa", "codTipoMov", "fecDocumento", "estDocCobrar"],
  {}
)
@Index("idx_estadocuenta", ["codEmpresa", "codTipoMov", "codCliente"], {})
@Index("XPKCXC_DOC_COBRAR", ["codEmpresa", "codDocCobrar"], { unique: true })
@Entity("cxc_doc_cobrar")
export class CxcDocCobrarModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("bigint", {
    primary: true,
    name: "cod_doc_cobrar"
  })
  codDocCobrar: string;

  @Column("numeric", {
    name: "cod_tipo_mov",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoMov: number | null;

  @Column("bigint", {
    name: "cod_cab_factura",
    nullable: true
  })
  codCabFactura: string | null;

  @Column("numeric", {
    name: "sec_movimiento_bancario",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secMovimientoBancario: number | null;

  @Column("numeric", {
    name: "cod_cliente",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCliente: number | null;

  @Column("numeric", {
    name: "cod_empleado",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpleado: number | null;

  @Column("varchar", { name: "observacion", nullable: true, length: 300 })
  observacion: string | null;

  @Column("numeric", {
    name: "cod_vendedor",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codVendedor: number | null;

  @Column("numeric", {
    name: "valor_ini",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorIni: number | null;

  @Column("char", { name: "est_iva", nullable: true, length: 1 })
  estIva: string | null;

  @Column("numeric", {
    name: "porc_iva",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  porcIva: number | null;

  @Column("numeric", {
    name: "valor_iva",
    nullable: true,
    precision: 15,
    scale: 2,
  })
  valorIva: number | null;

  @Column("numeric", { 
    name: "total", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  total: number | null;

  @Column("numeric", { 
    name: "abono", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  abono:  number | null;

  @Column("numeric", { 
    name: "saldo", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  saldo: number | null;

  @Column("char", { name: "num_ingreso", nullable: true, length: 18 })
  numIngreso: string | null;

  @Column("numeric", { 
    name: "motivo", 
    nullable: true, 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  motivo: number | null;

  @Column("date", { name: "fec_documento", nullable: true })
  fecDocumento: string | null;

  @Column("char", { name: "est_protestado", nullable: true, length: 1 })
  estProtestado: string | null;

  @Column("char", { name: "est_doc_cobrar", nullable: true, length: 3 })
  estDocCobrar: string | null;

  @Column("numeric", {
    name: "cod_banco",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBanco: number | null;

  @Column("numeric", {
    name: "num_documento",
    nullable: true,
    precision: 18,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  numDocumento: number | null;

  @Column("numeric", {
    name: "cod_rubro",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codRubro: number | null;

  @Column("varchar", {
    name: "titular_cuenta_ban",
    nullable: true,
    length: 300,
  })
  titularCuentaBan: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion",
    nullable: true
  })
  codCabTransaccion: string | null;

  @Column("char", { name: "est_pago", nullable: true, length: 18 })
  estPago: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_nd",
    nullable: true
  })
  codCabTransaccionNd: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_anu",
    nullable: true
  })
  codCabTransaccionAnu: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_anu_nd",
    nullable: true
  })
  codCabTransaccionAnuNd: string | null;

  @Column("char", {
    name: "est_protesto_empresa",
    nullable: true,
    comment:
      "est_protesto_empresa => nos indica si el protesto fue a favor de la empresa 'S' else 'N'",
    length: 1,
  })
  estProtestoEmpresa: string | null;

  @Column("numeric", {
    name: "valor_protesto",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorProtesto: number | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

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

  @Column("date", { name: "fec_vencimiento", nullable: true })
  fecVencimiento: string | null;

  @Column("numeric", {
    name: "cod_doc_cobrar_ch",
    nullable: true,
    precision: 18,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDocCobrarCh: number | null;

  @Column("varchar", { name: "punto_emision", nullable: true, length: 3 })
  puntoEmision: string | null;

  @Column("varchar", { name: "punto_venta", nullable: true, length: 3 })
  puntoVenta: string | null;

  @Column("varchar", { name: "num_secuencia", nullable: true, length: 9 })
  numSecuencia: string | null;

  @Column("numeric", {
    name: "cod_sucursal",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSucursal: number | null;

  @Column("varchar", { name: "est_envio_sri", nullable: true, length: 1 })
  estEnvioSri: string | null;

  @Column("varchar", { name: "num_autorizacion", nullable: true, length: 50 })
  numAutorizacion: string | null;

  @Column("varchar", { name: "clave_acceso", nullable: true, length: 50 })
  claveAcceso: string | null;

  @Column("datetime", { name: "fecha_autorizacion", nullable: true })
  fechaAutorizacion: Date | null;

  @Column("datetime", { name: "fec_emision_doc_sustento", nullable: true })
  fecEmisionDocSustento: Date | null;

  @Column("numeric", {
    name: "total_doc_sustento",
    nullable: true,
    precision: 10,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  totalDocSustento: number | null;

  @Column("numeric", {
    name: "cod_contrato",
    nullable: true,
    precision: 9,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codContrato: number | null;

  @Column("numeric", {
    name: "sec_contrato",
    nullable: true,
    comment:
      " 1: reserva\r\n 2: entrada\r\n 3: tabla de amortizacion\r\n 4: ultimo pago",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secContrato: number | null;

  @Column("varchar", { name: "tipo_cheque", nullable: true, length: 4 })
  tipoCheque: string | null;

  @Column("varchar", { name: "est_operaciones", nullable: true, length: 1 })
  estOperaciones: string | null;

  @Column("numeric", {
    name: "cod_opcion",
    nullable: true,
    precision: 4,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codOpcion: number | null;

  @Column("numeric", {
    name: "cod_contrato_aux",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codContratoAux: number | null;

  @Column("varchar", { name: "asiento_manual", nullable: true, length: 1 })
  asientoManual: string | null;

  @Column("numeric", {
    name: "cod_cuenta_debe_nc",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuentaDebeNc: number | null;

  @Column("numeric", {
    name: "cod_ruta",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codRuta: number | null;

  @Column("datetime", { name: "fec_ult_sync", nullable: true })
  fecUltSync: Date | null;

  @Column("numeric", {
    name: "id_proceso_sync",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  idProcesoSync: number | null;

  @Column("numeric", {
    name: "estado_sync",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  estadoSync: number | null;

  @Column("int", { name: "id_matricula", nullable: true })
  idMatricula: number | null;

  @Column("int", { name: "id_estudiante", nullable: true })
  idEstudiante: number | null;

  @Column("numeric", {
    name: "cod_turno_ptv",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTurnoPtv: number | null;
}
