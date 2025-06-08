import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { InvCabDevolucionProcesoInterface } from '../../../interfaces/inventario/invDevolucionCab.interface';
import { SecuenciaLargaControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SecuenciaLargaGetInterface } from '../../../interfaces/seguridad/secuenciaLarga.interface';
import { SegSucursalParametroModel } from '../../../entities/segSucursalParametroModel';
import InvCabDevolucionRepository from './repository';
import { NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { InvCabDevolucionModel } from '../../../entities/invCabDevolucionModel';

export default class InvCabDevolucionComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }
    
    async insert(cnx: CnxInterface, payload: InvCabDevolucionProcesoInterface) {
        try {
            const { codEmpresa, codSucursal } = payload;

            delete payload.codSucursal;

            const objCondSecuenciaLarga: SecuenciaLargaGetInterface = {
                codEmpresa,
                codSucursal,
                codParamSec                : 'cod_cab_devolucion',
                SegSucursalParametroModelMS: SegSucursalParametroModel
            };
            
            const { secuenciaLarga } = await new SecuenciaLargaControllerLib().getSecuenciaLarga(cnx, objCondSecuenciaLarga);
                
            const invCabDevolucionModel            = payload as InvCabDevolucionModel;
            invCabDevolucionModel.codCabDevolucion = secuenciaLarga;
            invCabDevolucionModel.fecIngreso       = new Date();
            invCabDevolucionModel.codUsuarioIng    = global.usuarioSistema.codUsuario;

            const respIngresar = await new InvCabDevolucionRepository().insert(cnx.cnxProceso, invCabDevolucionModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('cab devolucion'));
                
            return secuenciaLarga;
        } catch (error) {
            throw error;
        }
    }
    
    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error('Method not implemented.');
    }

    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error('Method not implemented.');
    }

}