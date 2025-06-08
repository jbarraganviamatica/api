import { CnxInterface } from '../interfaces/configuracion/cnx.interface';
import { 
    InvMovBodegaAnularInterface,
    InvMovBodegaIngresarInterface, 
    InvMovimientoCabProcesoIngInterface, 
    LibMovBodegaIngresarInterface, 
    LibMovBodegaValidsInterface
} from '../interfaces/inventario/invMovimientoCab.interface';
import { InvMovimientoDetProcesoInterface } from '../interfaces/inventario/invMovimientoDet.interface';
import { SegSucursalParametroModel } from '../entities/segSucursalParametroModel';
import { InvCabMovimientoModel } from '../entities/invCabMovimientoModel';
import { InvDetMovimientoModel } from '../entities/invDetMovimientoModel';
import { InvProdBodegaModel } from '../entities/invProdBodegaModel';
import { InvProductoLoteModel } from '../entities/invProductoLoteModel';
import { InvProdUbicacionModel } from '../entities/invProdUbicacionModel';
import { LibAsientoContableMovBodegaInterface } from '../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { InvMovBodegaControllerLib } from '@viamatica/mv3-lib-mov-bodegas';
import { InvDetMovimientoLoteModel } from '../entities/invDetMovimientoLoteModel';
import { LibMovBodegaAnularInterface } from '../interfaces/inventario/invMovimientoCab.interface';

export default class MovBodegaHelper {

    static async insert(
        cnx: CnxInterface,
        movimientoCab: InvMovimientoCabProcesoIngInterface, 
        arrObjIngMovimientoDet: InvMovimientoDetProcesoInterface[],
        objAsientoContable: LibAsientoContableMovBodegaInterface,
        objMovBodegaValids: LibMovBodegaValidsInterface
    ) {
        try {
            const payload: InvMovBodegaIngresarInterface = {
                movimientoCab,
                arrObjIngMovimientoDet
            };

            const objMovBodega: LibMovBodegaIngresarInterface = {
                payload,
                SegSucursalParametroModelMS: SegSucursalParametroModel,
                InvCabMovimientoModelMS    : InvCabMovimientoModel,
                InvDetMovimientoModelMS    : InvDetMovimientoModel,
                InvProdBodegaModelMS       : InvProdBodegaModel,
                InvProductoLoteModelMS     : InvProductoLoteModel,
                InvDetMovimientoLoteModelMS: InvDetMovimientoLoteModel,
                InvProdUbicacionModelMS    : InvProdUbicacionModel
            };

            const respMovBodega = await new InvMovBodegaControllerLib().insert(
                cnx,
                objMovBodega,
                objAsientoContable,
                objMovBodegaValids
            );

            return respMovBodega;
        } catch (error) {
            throw error;
        }
    }

    static async anular(
        cnx: CnxInterface,
        payload: InvMovBodegaAnularInterface,
        objAsientoContable: LibAsientoContableMovBodegaInterface,
        objMovBodegaValids: LibMovBodegaValidsInterface
    ) {
        try {
            const objMovBodega: LibMovBodegaAnularInterface = {
                payload,
                SegSucursalParametroModelMS: SegSucursalParametroModel,
                InvCabMovimientoModelMS    : InvCabMovimientoModel,
                InvDetMovimientoModelMS    : InvDetMovimientoModel,
                InvProdBodegaModelMS       : InvProdBodegaModel,
                InvProductoLoteModelMS     : InvProductoLoteModel,
                InvDetMovimientoLoteModelMS: InvDetMovimientoLoteModel,
                InvProdUbicacionModelMS    : InvProdUbicacionModel
            };

            const respMovBodega = await new InvMovBodegaControllerLib().anular(
                cnx,
                objMovBodega,
                objAsientoContable,
                objMovBodegaValids
            );

            return respMovBodega;
        } catch (error) {
            throw error;
        }
    }

}