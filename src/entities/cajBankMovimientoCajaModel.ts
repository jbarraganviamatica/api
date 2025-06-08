import { DateTime } from "luxon";
import {
  Column,
  Entity,
  Timestamp,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("caj_bank_movimiento_caja")
export class CajBankMovimientoCajaModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    comment: "hace referencia al codigo de la empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "sec_movimientos_caja",
    comment: "secuencia incrementable generada por seg_empresa_parametro",
    precision: 4,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secMovimientosCaja: number;

  @Column("numeric", {
    primary: true,
    name: "cod_caja",
    precision: 4,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCaja: number;

  @Column("numeric", {
    primary: true,
    name: "cod_rubro",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codRubro: number;

  @Column("numeric", {
    primary: true,
    name: "cod_tipo_mov",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoMov: number;

  @Column("numeric", {
    primary: true,
    name: "sec_movimiento",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secMovimiento: number |null ;

  @Column("numeric", {
    name: "cod_moneda",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMoneda: number | null;
  
  @Column("numeric", {
    name: "monto",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  monto: number | null;

  @Column("numeric", {
    name: "egreso",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  egreso: number | null;
  
  @Column("numeric", {
    name: "vuelto",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  vuelto: number | null;

  @Column("numeric", { 
    name: "cod_usuario", 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codUsuario: number;

  @Column("varchar", { name: "recibi_de", nullable: true, length: 40 })
  recibiDe: string | null;

  @Column("varchar", { name: "beneficiario", nullable: true, length: 20 })
  beneficiario: string | null;

  @Column("varchar", { name: "detalle", nullable: true, length: 150 })
  detalle: string | null;

  @Column("time", {
    name: "hora_movimiento",
    nullable: true,
  })
  horaMovimiento: string | null;

  @Column("datetime", {
    name: "fec_ingreso",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha ingreso",
  })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    comment: "DATOS DE AUDITORIA cod usuario que ingreso",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", {
    name: "fec_actualiza",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha de actualizacion del registro",
  })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha del actualizacion del registro",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("char", { name: "est_uso_mov_caja", nullable: true, length: 1 })
  estUsoMovCaja: string | null;

  @Column("char", { name: "est_tipo_mov", nullable: true, length: 1 })
  estTipoMov: string | null;

  @Column("date", {
    name: "fecha_apertura",
    nullable: true,
  })
  fechaApertura: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion",
  })
  codCabTransaccion: string | null;

  @Column("varchar", { name: "nro_vale", nullable: true, length: 50 })
  nroVale: string | null;

  @Column("char", { name: "est_vale", nullable: true, length: 1 })
  estVale: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_vuelto",
    nullable: true,
  })
  codCabTransaccionVuelto: string | null;

  @Column("numeric", {
    name: "tipo_beneficiario",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  tipoBeneficiario: number | null;

  @Column("numeric", {
    name: "cod_beneficiario",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBeneficiario: number | null;

  @Column("char", { name: "est_anulado", nullable: true, length: 1 })
  estAnulado: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_anulado",
    nullable: true,
  })
  codCabTransaccionAnulado: string | null;

  @Column("bigint", {
    name: "cod_cierre",
    nullable: true,
  })
  codCierre: string | null;

  @Column("varchar", { name: "cod_identificador", nullable: true, length: 6 })
  codIdentificador: string | null;

  @Column("varchar", { name: "est_cruce_vale", nullable: true, length: 1 })
  estCruceVale: string | null;

  @Column("bigint", {
    name: "cod_solicitud_reposicion",
    nullable: true,
  })
  codSolicitudReposicion: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion_vuelto_anulado",
    nullable: true,
  })
  codCabTransaccionVueltoAnulado: string | null;

  @Column("numeric", {
    name: "cod_opcion",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codOpcion: number | null;

  @Column("numeric", {
    name: "cod_modulo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codModulo: number | null;

}