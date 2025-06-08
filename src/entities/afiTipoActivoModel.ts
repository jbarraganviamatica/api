import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("afi_tipo_activo")
export class AfiTipoActivoModel {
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
    name: "cod_tipo_activo",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoActivo: number | null;

  @Column("varchar", { name: "nom_tipo_activo", nullable: true, length: 50 })
  nomTipoActivo: string | null;

  @Column("varchar", { name: "est_tipo_activo", nullable: true, length: 4 })
  estTipoActivo: string | null;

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
