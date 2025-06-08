import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { 
    AfiCaracteristicaDatoIngresarInterface, 
    AfiCaracteristicaDatoGetAllInterface,
    AfiCaracteristicaDatoCondicionesInterface,
} from '../../../interfaces/financiero/activos-fijos/afiCaracteristicaDato.interface';
import AfiCaracteristicaDatoRepository from './repository';
import { AfiCaracteristicaDatoModel } from "../../../entities/afiCaracteristicaDatoModel";
import { 
    NO_ACTUALIZA_REGISTRO,
    NO_ELIMINA_REGISTRO,
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";

export default class AfiCaracteristicaDatoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objCondiciones: AfiCaracteristicaDatoGetAllInterface,
    ) {
        try {
            const afiCaracteristicaDatoRepository = new AfiCaracteristicaDatoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objCondiciones,
            );

            return await afiCaracteristicaDatoRepository.getAll(cnx.cnxConsulta, condiciones);
        
        } catch (error) {
            throw error
        }
    }

    async getAllByCodActivoFijo(
        cnx: CnxInterface, 
        codEmpresa: number,
        codActivoFijo: number
    ) {
        try {
            
            return await new AfiCaracteristicaDatoRepository().getAllByCodActivoFijo(
                cnx.cnxConsulta,
                codEmpresa,
                codActivoFijo
            );
        
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objCondiciones: AfiCaracteristicaDatoGetAllInterface,
    ) {
        const {
            codEmpresa,
            listaParams
        } = objCondiciones;

        let condiciones = `WHERE caract_dato.cod_empresa = ${ codEmpresa }\n`;
        if(listaParams.length > 0){
            let arrObjParametro = listaParams.split(',');
            let listCodParametro = '';
            for(const obj of arrObjParametro){
                listCodParametro += `${obj},`
            }
            listCodParametro = listCodParametro.substring(0, listCodParametro.length - 1);
            condiciones += `AND caract_dato.cod_activo_fijo IN(${listCodParametro})`
        }

        return condiciones;
    }

    async insert(
        cnx: CnxInterface,
        payload: AfiCaracteristicaDatoIngresarInterface) {
        try {
            const afiCaracteristicaDatoModel = payload as AfiCaracteristicaDatoModel;

            afiCaracteristicaDatoModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            afiCaracteristicaDatoModel.fecIngreso     = new Date();
            const respIngresar = await new AfiCaracteristicaDatoRepository().insert(cnx.cnxProceso, afiCaracteristicaDatoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `caracteristica dato (${afiCaracteristicaDatoModel.codActivoFijo})`
                ));

            return respIngresar.codActivoFijo

        } catch (error) {
            throw error;
        }
    }

    async updateCaracteristicaDato(
        cnx: CnxInterface, 
        objCondiciones: AfiCaracteristicaDatoCondicionesInterface, 
        payload: AfiCaracteristicaDatoIngresarInterface) {
        try {
            const afiCaracteristicaDatoModel = payload as AfiCaracteristicaDatoModel;

            afiCaracteristicaDatoModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            afiCaracteristicaDatoModel.fecActualiza     = new Date();
            const respIngresar = await new AfiCaracteristicaDatoRepository().updateDatoCaracteristica(
                cnx.cnxProceso,
                objCondiciones,
                afiCaracteristicaDatoModel
            );

            if (!respIngresar)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `caracteristica dato (${afiCaracteristicaDatoModel.codActivoFijo})`
                ));

            return objCondiciones.codActivoFijo

        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }

    async hardDelete(
        cnx: CnxInterface, 
        codEmpresa:number, 
        codActivoFijo: number,
        codCaracteristica: number
        ){
        try {
            
            const resp = await new AfiCaracteristicaDatoRepository().hardDelete(
                cnx.cnxProceso,
                codEmpresa,
                codActivoFijo,
                codCaracteristica
            );

            if (resp.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('caracteristica dato'));

            return codActivoFijo

        } catch (error) {
            throw error;
        }
    }
    
}