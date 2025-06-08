import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
// import { CxpMovimientos } from "./CxpMovimientos";
// import { SriCuentaRetencion } from "./SriCuentaRetencion";
// import { CxpRetMovimientosDivisas } from "./CxpRetMovimientosDivisas";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

@Index("R_111", ["codMovimiento", "codEmpresa"], {})
@Index("XIF2CXP_RET_MOVIMIENTOS", ["codMovimiento", "codEmpresa"], {})
@Index("XIF4CXP_RET_MOVIMIENTOS", ["codEmpresa", "codRetencion"], {})
@Index(
  "XPKCXP_RET_MOVIMIENTOS",
  ["codSecRetencion", "codMovimiento", "codEmpresa"],
  { unique: true }
)
@Entity("cxp_ret_movimientos")
export class CxpRetMovimientosModel {
  @Column("decimal", {
    primary: true,
    name: "cod_sec_retencion",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codSecRetencion: number;

  @Column("decimal", {
    primary: true,
    name: "cod_movimiento",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMovimiento: number;

  @Column("decimal", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codEmpresa: number;

  @Column("decimal", {
    name: "cod_retencion",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codRetencion: number | null;

  @Column("varchar", {
    name: "nro_serie_retencion",
    nullable: true,
    length: 25,
  })
  nroSerieRetencion: string | null;

  @Column("varchar", {
    name: "num_autorizacion_ret",
    nullable: true,
    length: 50,
  })
  numAutorizacionRet: string | null;

  @Column("decimal", {
    name: "valor_base",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valorBase: number | null;

  @Column("decimal", {
    name: "porcentaje",
    nullable: true,
    precision: 8,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper(),
  })
  porcentaje: number | null;

  @Column("decimal", { 
    name: "valor", 
    nullable: true, 
    precision: 15, 
    scale: 4,
    transformer: new ColumnNumericTransformerHelper(), 
  })
  valor: number | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("decimal", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("decimal", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuarioAct: number | null;

  @Column("varchar", {
    name: "fecha_autorizacion",
    nullable: true,
    comment: "Fecha autorizacion facturacion electronica",
    length: 40,
  })
  fechaAutorizacion: string | null;

  @Column("char", {
    name: "est_envio_sri",
    nullable: true,
    comment: "Estado envio facturacion electronica a sri",
    length: 1,
  })
  estEnvioSri: string | null;

  @Column("decimal", {
    name: "cod_sec_provision",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codSecProvision: number | null;

  @Column("varchar", { name: "clave_acceso", nullable: true, length: 50 })
  claveAcceso: string | null;

  // @ManyToOne(
  //   () => CxpMovimientos,
  //   (cxpMovimientos) => cxpMovimientos.cxpRetMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_movimiento", referencedColumnName: "codMovimiento" },
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  // ])
  // cxpMovimientos: CxpMovimientos;

  // @ManyToOne(
  //   () => SriCuentaRetencion,
  //   (sriCuentaRetencion) => sriCuentaRetencion.cxpRetMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_retencion", referencedColumnName: "codRetencion" },
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  // ])
  // sriCuentaRetencion: SriCuentaRetencion;

  // @OneToMany(
  //   () => CxpRetMovimientosDivisas,
  //   (cxpRetMovimientosDivisas) => cxpRetMovimientosDivisas.cxpRetMovimientos
  // )
  // cxpRetMovimientosDivisas: CxpRetMovimientosDivisas[];
}
