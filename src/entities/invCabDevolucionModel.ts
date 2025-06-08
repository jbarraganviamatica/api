import { Column, Entity, Index, OneToMany } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
import { InvDetDevolucionModel } from "./invDetDevolucionModel";

@Index("FK_DOC_CXP", ["codEmpresa", "codDocSustento"], {})
@Index("FK_DOC_CXP_NC", ["codEmpresa", "codDocNc"], {})
@Index("FK_TRANSACCION", ["codEmpresa", "codCabTransaccion"], {})
@Entity("inv_cab_devolucion")
export class InvCabDevolucionModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("bigint", {
    primary: true,
    name: "cod_cab_devolucion"
  })
  codCabDevolucion: string;

  @Column("bigint", {
    name: "cod_cab_transaccion",
    nullable: true
  })
  codCabTransaccion: string | null;

  @Column("numeric", {
    name: "cod_proveedor",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codProveedor: number | null;

  @Column("bigint", {
    name: "cod_doc_sustento",
    nullable: true
  })
  codDocSustento: string | null;

  @Column("datetime", { name: "fec_devolucion", nullable: true })
  fecDevolucion: Date | null;

  @Column("numeric", {
    name: "valor_movimiento",
    nullable: true,
    precision: 15,
    scale: 2,
  })
  valorMovimiento: number | null;

  @Column("varchar", {
    name: "num_doc_sustento",
    nullable: true,
    comment: "num_factura cxp",
    length: 18,
  })
  numDocSustento: string | null;

  @Column("varchar", { name: "descripcion", nullable: true, length: 200 })
  descripcion: string | null;

  @Column("varchar", { name: "estado", nullable: true, length: 2 })
  estado: string | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
  })
  codUsuarioAct: number | null;

  @Column("bigint", {
    name: "cod_doc_nc",
    nullable: true
  })
  codDocNc: string | null;

  // @OneToMany(
  //   () => InvDetDevolucion,
  //   (invDetDevolucion) => invDetDevolucion.invCabDevolucion
  // )
  // invDetDevolucions: InvDetDevolucion[];
}
