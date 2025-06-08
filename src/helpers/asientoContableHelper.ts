import { ConAsientoContableControllerLib } from "@viamatica/mv3-lib-asientos-contables";
import { ConCabTransaccionModel } from "../entities/conCabTransaccionModel";
import { ConDetTransaccionModel } from "../entities/conDetTransaccionModel";
import { ConTipoMovimientoModel } from "../entities/conTipoMovimientoModel";
import { SegSucursalParametroModel } from "../entities/segSucursalParametroModel";
import { CnxInterface } from "../interfaces/configuracion/cnx.interface";
import { 
    ConAsientoContableAnularInterface,
    ConAsientoContableCabProcesoInterface, 
    ConAsientoContableIngresarInterface,
    LibAsientoContableAnularInterface,
    LibAsientoContableIngresarInterface 
} from "../interfaces/financiero/contabilidad/conAsientoContableCab.interface";
import { ConAsientoContableDetProcesoInterface } from "../interfaces/financiero/contabilidad/conAsientoContableDet.interface";

export default class AsientoContableHelper {

    static async insert(
        cnx: CnxInterface,
        cabecera: ConAsientoContableCabProcesoInterface,
        arrObjIngDetalle: ConAsientoContableDetProcesoInterface[],
        numInvocAntSecuencia: number = 0
    ) {
        try {
            const payloadAsientoContable: ConAsientoContableIngresarInterface =  {
                cabecera,
                arrObjIngDetalle
            };

            const objAsientoContable: LibAsientoContableIngresarInterface = {
                payload                    : payloadAsientoContable,
                SegSucursalParametroModelMS: SegSucursalParametroModel,
                ConCabTransaccionModelMS   : ConCabTransaccionModel,
                ConDetTransaccionModelMS   : ConDetTransaccionModel,
                ConTipoMovimientoModelMS   : ConTipoMovimientoModel
            };

            const respAsientoContable = await new ConAsientoContableControllerLib().insert(
                cnx, 
                objAsientoContable,
                numInvocAntSecuencia
            );

            return respAsientoContable;
        } catch (error) {
            throw error;
        }
    }

    static async anular(
        cnx: CnxInterface,
        payload: ConAsientoContableAnularInterface,
        numInvocAntSecuencia: number = 0
    ) {
        try {
            const objAsientoContable: LibAsientoContableAnularInterface = {
                payload,
                SegSucursalParametroModelMS: SegSucursalParametroModel,
                ConCabTransaccionModelMS   : ConCabTransaccionModel,
                ConDetTransaccionModelMS   : ConDetTransaccionModel,
                ConTipoMovimientoModelMS   : ConTipoMovimientoModel   
            };

            const respAsientoContable = await new ConAsientoContableControllerLib().anular(
                cnx, 
                objAsientoContable,
                numInvocAntSecuencia
            );
            
            return respAsientoContable;
        } catch (error) {
            throw error;
        }
    }

}