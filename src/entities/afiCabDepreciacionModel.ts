import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("afi_cab_depreciacion")
export class AfiCabDepreciacionModel {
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
    name: "cod_cab_depreciacion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCabDepreciacion: number | null;

  @Column("bigint", {
    primary: true,
    name: "cod_cab_transaccion",
  })
  codCabTransaccion: string | null;

  @Column("date", {
    name: "fecha_depreciacion",
    nullable: true,
  })
  fechaDepreciacion: Date | null;

  @Column("numeric", {
    name: "total_depreciacion",
    precision: 15,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  totalDepreciacion: number | null;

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
    name: "fec_ingreso",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha ingreso",
  })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha del actualizacion del registro",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("datetime", {
    name: "fec_actualiza",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha de actualizacion del registro",
  })
  fecActualiza: Date | null;

  @Column("varchar", { name: "estado", nullable: true, length: 2 })
  estado: string | null;

  @Column("date", {
    name: "fec_anulacion",
    nullable: true,
  })
  fecAnulacion: Date | null;

}
