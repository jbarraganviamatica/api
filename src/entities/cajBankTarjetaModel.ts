import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
//import { CajBankTipoTarjetaModel } from "./cajBankTipoTarjetaModel";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

/*@Index(
  "fk_caj_bank_tarjeta_caj_bank_tipo_tarjeta1_idx",
  ["codEmpresa", "codTipoTarjeta"],
  {}
)*/
@Entity("caj_bank_tarjeta")
export class CajBankTarjetaModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("varchar", {
    primary: true,
    name: "nro_tarjeta",
    nullable: true,
    length: 20,
  })
  nroTarjeta: string;

  @Column("numeric", {
    primary: true,
    name: "cod_banco",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBanco: number;

  @Column("numeric", {
    name: "cod_cuenta",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number;

  @Column("numeric", {
    name: "cod_tipo_tarjeta",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoTarjeta: number;

  @Column("char", { name: "estado", nullable: true, length: 1 })
  estado: string | null;

  @Column("varchar", { name: "motivo_inactiva", nullable: true, length: 150 })
  motivoInactiva: string | null;

  @Column("varchar", { name: "clase_tarjeta", nullable: true, length: 50 })
  claseTarjeta: string | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_maestro_tarjeta",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMaestroTarjeta: number | null;
 /*
  @ManyToOne(
    () => CajBankTipoTarjetaModel,
    (cajBankTipoTarjeta) => cajBankTipoTarjeta.cajBankTarjetas,
    { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  )
  @JoinColumn([
    { name: "cod_empresa", referencedColumnName: "codEmpresa" },
    { name: "cod_tipo_tarjeta", referencedColumnName: "codTipoTarjeta" },
  ])
  cajBankTipoTarjeta: CajBankTipoTarjetaModel;*/
}
