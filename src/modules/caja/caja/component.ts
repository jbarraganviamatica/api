import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CajBankCajaRepository from './repository';
import { NO_ACTUALIZA_REGISTRO, NO_ELIMINA_REGISTRO, NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CajBankCajaModel } from "../../../entities/cajBankCajaModel";
import { 
    CajBankCajaGetAllInterface, 
    CajBankCajaGetAutocompleteTiposInterface, 
    CajBankCajaProcesoInterface 
} from "../../../interfaces/financiero/caja/cajBankCaja.interface";
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";

export default class CajaBankCajaComponent implements ComponentInterface {

    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cajBankCajaRepository = new CajBankCajaRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cajBankCajaRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cajBankCajaRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CajBankCajaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            tipoCaja,
            estado,
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE caj_bank_caja.cod_empresa = ${ codEmpresa }\n`;
        
        condiciones += tipoCaja ? `AND caj_bank_caja.tipo_caja = '${ tipoCaja }'\n` : '';
        condiciones += estado ? `AND caj_bank_caja.est_caja = '${ estado }'\n` : '';
        condiciones += campoBusqueda ? `AND (caj_bank_caja.cod_caja  like '%${campoBusqueda}%' OR
            caj_bank_caja.nom_caja like '%${campoBusqueda}%' )\n` : '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodCaja(
        cnx: CnxInterface,
        codEmpresa: number,
        codCaja: number
    ) {
        return new CajBankCajaRepository().getByCodCaja(
            cnx.cnxConsulta,
            codEmpresa,
            codCaja
        );
    }

    getByCodCajero(
        cnx: CnxInterface,
        codEmpresa: number,
        codCajero: number
    ) {
        return new CajBankCajaRepository().getByCodCajero(
            cnx.cnxConsulta,
            codEmpresa,
            codCajero
        );
    }

    getByNomCaja(
        cnx: CnxInterface,
        codEmpresa: number,
        nomCaja: string
    ) {
        return new CajBankCajaRepository().getByNomCaja(
            cnx.cnxConsulta,
            codEmpresa,
            nomCaja
        );
    }

    getByCodUsuario(
        cnx: CnxInterface,
        codEmpresa: number,
        codUsuario: number
    ) {
        return new CajBankCajaRepository().getByCodUsuario(
            cnx.cnxConsulta,
            codEmpresa,
            codUsuario
        );

    }

    async insert(
        cnx: CnxInterface,
        payload: CajBankCajaProcesoInterface,
        ) {
        try {
            const cajBankCajaModel = payload as CajBankCajaModel;

            const libParametros    = new SegEmpresaParametroControllerLib();

            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_caja",
            );

            cajBankCajaModel.codCaja = valParametro;
            cajBankCajaModel.valorActual = payload.maxCaja;
            cajBankCajaModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            cajBankCajaModel.fecIngreso     = new Date();
        
            const respIngresar = await new CajBankCajaRepository().insert(cnx.cnxProceso, cajBankCajaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`caja bank`));

            return valParametro

        } catch (error) {
            throw error;
        }
    }

    async updateValorActual(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codCaja: number,
        monto: number
        ) {
            try {
                const [ datoCaja ] = await this.getByCodCajero(
                    cnx,
                    codEmpresa,
                    codCaja
                )
                
                const cajBankCajaModel  = new CajBankCajaModel;
                cajBankCajaModel.valorActual = datoCaja.valorActual + monto;
                
                const respIngresar = await new CajBankCajaRepository().update(
                    cnx.cnxProceso, 
                    codEmpresa,
                    codCaja,
                    cajBankCajaModel
                );
    
                if(!respIngresar)
                    throw new Error(NO_ACTUALIZA_REGISTRO('caja bank'));
    
                return codCaja;
                
            } catch (error) {
                throw error; 
            }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codCaja: number,
        payload: CajBankCajaProcesoInterface) {
        try {

            const cajBankCajaModel = payload as CajBankCajaModel;
            cajBankCajaModel.codUsuarioAct  = global.usuarioSistema.codUsuario;
            cajBankCajaModel.fecActualiza     = new Date();
            
            const respActualizar = await new CajBankCajaRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codCaja,
                cajBankCajaModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('caja bank'));

            return codCaja
            
        } catch (error) {
            throw error;
        }
    }
    
    async delete(
        cnx: CnxInterface,
        codEmpresa: number,
        codCaja: number) {
        try {

            const cajBankCajaModel            = new CajBankCajaModel();
            cajBankCajaModel.estCaja         = 'I';
            cajBankCajaModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            cajBankCajaModel.fecActualiza     = new Date();

            const resp = await new CajBankCajaRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codCaja,
                cajBankCajaModel
            );

            if (resp.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('caja'));

            return codCaja
            
        } catch (error) {
            throw error;
        }
    }
   
    getCombo(cnx: CnxInterface, codEmpresa: number, tipoCaja: string) {
        return new CajBankCajaRepository().getCombo(
            cnx.cnxConsulta,
            codEmpresa,
            tipoCaja
        );
    }

    getAutocompleteRubro(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new CajBankCajaRepository().getAutocompleteRubro(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getAutocompleteTipoCajaAndTipoUsuario(
        cnx: CnxInterface,
        condiciones: CajBankCajaGetAutocompleteTiposInterface
    ) {
        const {
            codEmpresa,
            tipoCaja,
            tipUsuario,
            codUsuario,
            nomCaja
        } = condiciones;

        let query = `WHERE caja.cod_empresa = ${ codEmpresa }
            AND caja.tipo_caja = '${ tipoCaja }'
            AND caja.est_caja = 'A'\n`;

        query += (tipUsuario !== 'A') ? `AND caja.cod_usuario = ${ codUsuario }\n` : '';

        query += nomCaja ? `AND caja.nom_caja LIKE '%${ nomCaja }%'\n` : '';
        
        query += `ORDER BY nomCaja`;

        return new CajBankCajaRepository().getAutocompleteTipoCajaAndTipoUsuario(cnx.cnxConsulta, query);
    }

}