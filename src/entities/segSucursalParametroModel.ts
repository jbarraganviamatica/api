import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { SegEmpresa } from "./SegEmpresa";

@Index("seg_sucursal_parametro_ibfk_2", ["codSucursal"], {})
@Index("XIF1SEG_SUCURSAL_PARAMETRO", ["codEmpresa"], {})
@Index(
  "XPKSEG_SUCURSAL_PARAMETRO",
  ["codEmpresa", "codSucursal", "codParametro"],
  { unique: true }
)
@Entity("seg_sucursal_parametro")
export class SegSucursalParametroModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_sucursal",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSucursal: number;

  @Column("varchar", { primary: true, name: "cod_parametro", length: 40 })
  codParametro: string;

  @Column("varchar", { name: "des_parametro", nullable: true, length: 255 })
  desParametro: string | null;

  @Column("varchar", {
    name: "tip_parametro",
    nullable: true,
    comment: "Si el campo es N:Numerico; T:Texto",
    length: 1,
  })
  tipParametro: string | null;

  @Column("numeric", {
    name: "val_parametro",
    nullable: true,
    comment: "Si el campo tip_parametro es N se almacenara aqui el numero",
    precision: 16,
    scale: 3,
    transformer: new ColumnNumericTransformerHelper()
  })
  valParametro: number | null;

  @Column("text", {
    name: "txt_parametro",
    nullable: true,
    comment: "Si el campo tip_parametro es T se almacenara aqui el texto",
  })
  txtParametro: string | null;

  @Column("varchar", {
    name: "est_modificable",
    nullable: true,
    comment: "Si este campo se modificara o no en caso de secuencia",
    length: 1,
  })
  estModificable: string | null;

  @Column("numeric", {
    name: "cod_modulo",
    comment: "Modulo al que pertenece el parametro",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codModulo: number;

  @Column("datetime", { name: "fec_actualizacion", nullable: true })
  fecActualizacion: Date | null;

  @Column("datetime", { name: "fec_ult_sync", nullable: true })
  fecUltSync: Date | null;

  @Column("numeric", {
    name: "id_proceso_sync",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  idProcesoSync: number | null;

  @Column("numeric", {
    name: "estado_sync",
    nullable: true,
    precision: 2,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  estadoSync: number | null;

  // @ManyToOne(
  //   () => SegEmpresa,
  //   (segEmpresa) => segEmpresa.segSucursalParametros,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([{ name: "cod_empresa", referencedColumnName: "codEmpresa" }])
  // codEmpresa2: SegEmpresa;
}
