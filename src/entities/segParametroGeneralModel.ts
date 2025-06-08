import { Column, Entity, Index } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';
@Index("XPKSEG_EMPRESA_PARAMETRO", ["codParametro"], {
      unique: true,
})

@Entity("seg_parametro_general")
export class SegParametroGeneralModel {
  @Column("varchar", { primary: true, name: "cod_parametro", length: 40 })
  codParametro: string;

  @Column("varchar", { name: "des_parametro", nullable: true, length: 255 })
  desParametro: string | null;
  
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
}
