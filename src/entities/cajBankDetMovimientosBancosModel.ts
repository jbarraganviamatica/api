import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

// import { CajBankMovimientosBancos } from "./CajBankMovimientosBancos";

@Index(
  "fk_caj_bank_det_movimientos_bancos_caj_bank_movimientos_ban_idx",
  ["codEmpresa", "codMovBancos"],
  {}
)
@Entity("caj_bank_det_movimientos_bancos")
export class CajBankDetMovimientosBancosModel {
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
    name: "cod_mov_bancos"
  })
  codMovBancos: string;

  @Column("numeric", {
    primary: true,
    name: "sec_detalle_bancos",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secDetalleBancos: number;

  @Column("numeric", {
    name: "cod_cuenta",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number;

  @Column("numeric", {
    name: "monto",
    nullable: true,
    precision: 15,
    scale: 2
  })
  monto: number | null;

  @Column("numeric", {
    name: "montoh",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  montoh: number | null;

  @Column("numeric", {
    name: "cod_centro_costo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCentroCosto: number | null;

  // @ManyToOne(
  //   () => CajBankMovimientosBancos,
  //   (cajBankMovimientosBancos) =>
  //     cajBankMovimientosBancos.cajBankDetMovimientosBancos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_mov_bancos", referencedColumnName: "codMovBancos" },
  // ])
  // cajBankMovimientosBancos: CajBankMovimientosBancos;
}