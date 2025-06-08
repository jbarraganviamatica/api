import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

@Entity("con_cierre_contable")
export class ConCierreContableModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 16,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_cierre_contable",
    precision: 16,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCierreContable: number;

  @Column("numeric", {
    primary: true,
    name: "cod_sec_periodo",
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSecPeriodo: number;

  @Column("varchar", { name: "mes_cierre", nullable: true, length: 2 })
  mesCierre: string | null;

  @Column("varchar", { name: "ano_cierre", nullable: true, length: 5 })
  anoCierre: string | null;

  @Column("varchar", { name: "estado", nullable: true, length: 2 })
  estado: string | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("decimal", {
    name: "cod_usuario_ing",
    nullable: true,
    comment: "DATOS DE AUDITORIA cod usuario que ingreso",
    precision: 6,
    scale: 0,
  })
  codUsuarioIng: string | null;

  @Column("datetime", {
    name: "fec_actualiza",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha de actualizacion del registro",
  })
  fecActualiza: Date | null;

  @Column("decimal", {
    name: "cod_usuario_act",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha del actualizacion del registro",
    precision: 6,
    scale: 0,
  })
  codUsuarioAct: string | null;
  
}