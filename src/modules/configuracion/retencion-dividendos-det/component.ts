import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import ConfRetencionDividendosDetRepository from './repository'
import { 
    ConfDetRetencionDividendosClavesInterface, 
    ConfDetRetenionDividendosProcesoInterface 
} from '../../../interfaces/configuracion/confRetencionDividendosDet.interface';
import { ConfFraccionRetDividendosDetModel } from '../../../entities/ConfFraccionRetDividendosDetModel';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from '../../../globals/seguridad/mensajes';
export default class ConfRetencionDividendosDetComponent implements ComponentInterface {
   
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }

    getAllByCodFraccionRetDividendo(
        cnx: CnxInterface,
        codEmpresa: number,
        codFraccionRetDividendo: number
    ) {
        return new ConfRetencionDividendosDetRepository().getAllByCodFraccionRetDividendo(
            cnx.cnxConsulta,
            codEmpresa,
            codFraccionRetDividendo
        );
    }

    getMaxCodDetFraccionRetDividendoByCod(
        cnx: CnxInterface,
        codEmpresa: number,
        codFraccionRetDividendo: number
    ) {
        return new ConfRetencionDividendosDetRepository().getMaxCodDetFraccionRetDividendoByCod(
            cnx.cnxConsulta,
            codEmpresa,
            codFraccionRetDividendo
        );
    }
    
    async insert(
        cnx: CnxInterface,
        payload: ConfDetRetenionDividendosProcesoInterface
    ) {
        try {
            
            const confFraccionRetDividendosDetModel = payload as ConfFraccionRetDividendosDetModel;

            const respIngresar = await new ConfRetencionDividendosDetRepository().insert(cnx.cnxProceso, confFraccionRetDividendosDetModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`fraccion ret dividendo det`));

            return payload.codDetFraccionRetDividendo;

        } catch (error) {
            throw error;
        }
    }
    
    async updateByCods(
        cnx: CnxInterface,
        objCondiciones: ConfDetRetencionDividendosClavesInterface,
        payload: ConfDetRetenionDividendosProcesoInterface) {
        try {

            const confFraccionRetDividendosDetModel = payload as ConfFraccionRetDividendosDetModel;

            const respActualizar = await new ConfRetencionDividendosDetRepository().updateByCods(
                cnx.cnxProceso,
                objCondiciones,
                confFraccionRetDividendosDetModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('fraccion ret dividendo det'));

            return objCondiciones.codDetFraccionRetDividendo;

        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error('Method not implemented.');
    }

    async hardDelete(
        cnx: CnxInterface, 
        objCondiciones: ConfDetRetencionDividendosClavesInterface,
    ){
        try {
           
            const respActualizar = await new ConfRetencionDividendosDetRepository().hardDelete(
                cnx.cnxProceso,
                objCondiciones,
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('fraccion ret dividendo det'));

            return objCondiciones.codDetFraccionRetDividendo;

        } catch (error) {
            throw error;
        }
    }
    

    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error('Method not implemented.');
    }

}