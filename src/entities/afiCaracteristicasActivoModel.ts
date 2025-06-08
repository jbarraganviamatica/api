import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("afi_caracteristicas_activo")
export class AfiCaracteristicasActivoModel {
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
    name: "cod_caracteristica",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCaracteristica: number;

  @Column("varchar", { name: "nom_caracteristica", nullable: true, length: 50 })
  nomCaracteristica: string | null;

  @Column("varchar", { name: "des_caracteristica", nullable: true, length: 150 })
  desCaracteristica: string | null;

  @Column("char", { name: "tipo_dato", nullable: true, length: 1 })
  tipoDato: string | null;

  @Column("int", {
    primary: true,
    name: "long_campo",
    nullable: true
  })
  longCampo: number | null;

  @Column("char", { name: "est_caracteristica", nullable: true, length: 1 })
  estCaracteristica: string | null;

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

}
