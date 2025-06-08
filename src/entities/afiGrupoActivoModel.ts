import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("afi_grupo_activo")
export class AfiGrupoActivoModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_grupo_activo",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codGrupoActivo: number | null;

  @Column("varchar", { name: "nom_grupo_activo", nullable: true, length: 50 })
  nomGrupoActivo: string | null;

  @Column("numeric", {
    primary: true,
    name: "cod_tipo_activo",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codTipoActivo: number | null;

  @Column("varchar", { name: "abreviacion", nullable: true, length: 4 })
  abreviacion: string | null;

  @Column("numeric", {
    primary: true,
    name: "cod_cuenta_gasto",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCuentaGasto: number | null;

  @Column("numeric", {
    primary: true,
    name: "cod_cuenta_depreciacion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCuentaDepreciacion: number | null;

  @Column("numeric", {
    primary: true,
    name: "cod_cuenta_dadodebaja",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCuentaDadodebaja: number | null;

  @Column("varchar", { name: "descripcion", nullable: true, length: 100 })
  descripcion: string | null;

  @Column("numeric", {
    primary: true,
    name: "anio_vida_util",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  anioVidaUtil: number | null;

  @Column("numeric", {
    primary: true,
    name: "porc_depreciacion",
    precision: 10,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  porcDepreciacion: number | null;

  @Column("varchar", { name: "est_grupo_activo", nullable: true, length: 4 })
  estGrupoActivo: string | null;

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
    transformer: new ColumnNumericTransformerHelper(),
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
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuarioAct: number | null;

  @Column("numeric", {
    primary: true,
    name: "cod_tipo_depreciacion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codTipoDepreciacion: number | null;
}
