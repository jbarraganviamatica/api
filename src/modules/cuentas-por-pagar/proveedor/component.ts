import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { 
    CxpProveedorGetAllInterface, 
    CxpProveedorProcesoInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpProveedor.interface ';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import CxpProveedorRepository from './repository';
import { 
    NO_INGRESA_REGISTRO, 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO 
} from '../../../globals/seguridad/mensajes';
import { CxpProveedoresModel } from "../../../entities/cxpProveedoresModel";

export default class CxpProveedorComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpProveedorRepository = new CxpProveedorRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cxpProveedorRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cxpProveedorRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CxpProveedorGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            busqueda,
            numIdentificacion,
            telefono,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cxp_proveedores.cod_empresa = ${ codEmpresa }\n`;

        condiciones += busqueda 
        ? `AND (CONCAT(persona.nombres, ' ', persona.apellidos) LIKE UPPER('%${ busqueda }%') 
            OR persona.nombre_comercial LIKE UPPER('%${ busqueda }%')
            OR persona.razon_social LIKE UPPER('%${ busqueda }%'))\n`
        : '';
        condiciones += numIdentificacion ? `AND persona.num_identificacion LIKE '%${ numIdentificacion }%'\n` : '';
        condiciones += telefono ? `AND persona_direccion.telefono LIKE '%${ telefono }%'\n` : '';
        condiciones += estado ? `AND cxp_proveedores.est_proveedor = '${ estado }'\n` : '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodProveedor(
        cnx: CnxInterface,
        codEmpresa: number,
        codProveedor: number
    ) {
        return new CxpProveedorRepository().getByCodProveedor(
            cnx.cnxConsulta,
            codEmpresa,
            codProveedor
        );
    }

    getComboByCodClaseProveedor(
        cnx: CnxInterface,
        codEmpresa: number,
        codClaseProveedor: number
    ) {
        return new CxpProveedorRepository().getComboByCodClaseProveedor(
            cnx.cnxConsulta,
            codEmpresa,
            codClaseProveedor
        );
    }

    async insert(cnx: CnxInterface, payload: CxpProveedorProcesoInterface) {
        try {

            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_proveedor'   
            );
            
            const cxpProveedorModel  = payload as CxpProveedoresModel;
            cxpProveedorModel.codProveedor    = valParametro;
            cxpProveedorModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cxpProveedorModel.fecIngreso    = new Date();
            
            const respIngresar = await new CxpProveedorRepository().insert(cnx.cnxProceso, cxpProveedorModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('proveedor'));
                
            return cxpProveedorModel.codProveedor;
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface, 
        codEmpresa: number,
        codProveedor: number, 
        payload: CxpProveedorProcesoInterface
    ) {
        try {
            const vtsProveedorModel         = payload as CxpProveedoresModel;
            vtsProveedorModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            vtsProveedorModel.fecActualiza  = new Date();

            const respActualizar = await new CxpProveedorRepository().update(
                cnx.cnxProceso, 
                codEmpresa,
                codProveedor,
                vtsProveedorModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('proveedor'));
                
            return codProveedor;

        } catch (error) {
            throw error;
        }
    }
    
    async delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codProveedor: number
    ) {
        try {
            const cxpProveedorModel         = new CxpProveedoresModel();
            cxpProveedorModel.estProveedor    = 'I';
            cxpProveedorModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cxpProveedorModel.fecActualiza  = new Date();

            const respEliminar = await new CxpProveedorRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codProveedor,
                cxpProveedorModel
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('proveedor'));
                
            return codProveedor;
        } catch (error) {
            throw error;
        }
    }

}