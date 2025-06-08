import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ConTipoMovGetAllInterface, ConTipoMovProcesoInterface } from '../../../interfaces/financiero/contabilidad/conTipoMovimiento.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_LISTADO, NO_EXISTE_REGISTRO, REGISTRO_DUPLICADO_EN_TABLA } from '../../../globals/seguridad/mensajes';
import ConTipoMovimientoComponent from "./component";

export default class ConTipoMovimientoController implements ControllerInterface {
    
    /**
     * @description Listar tipos de movimiento por filtros 
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as ConTipoMovGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            return new ConTipoMovimientoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar tipo movimiento por codTipoMov
     * @param req 
     * @returns ConTipoMovimientoModel
    */
    async getByCodTipoMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codTipoMov        = Number(req.params.codTipoMov);

            const [ datosMovimiento ] = await new ConTipoMovimientoComponent().getByCodTipoMovimiento(
                cnx,
                codEmpresa,
                codTipoMov
            );

            if(!datosMovimiento)
                throw new Error(NO_EXISTE_REGISTRO('tipo movimiento'));
            
            return datosMovimiento;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar tipos de movimiento por cod empresa para combo
     * @param req 
     * @returns array
    */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);

            const datosTipoMov = await new ConTipoMovimientoComponent().getCombo(cnx, codEmpresa);

            if(datosTipoMov.length === 0)
                throw new Error(NO_EXISTE_LISTADO('tipo movimiento'));
                
            return datosTipoMov;
        } catch (error) {
            throw error;
        }   
    }

    /**
     * @description Listar tipos de movimiento por por tipo mov.
     * @param req 
     * @returns array
    */
    async getComboModBancosByTipoMov(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.query.codEmpresa);
            const tipMovimiento     = String(req.query.tipMovimiento);

            const datosTipoMov = await new ConTipoMovimientoComponent().getComboModBancosByTipoMov(cnx, codEmpresa, tipMovimiento);

            if(datosTipoMov.length === 0)
                throw new Error(NO_EXISTE_LISTADO('tipo movimiento'));
                
            return datosTipoMov;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresar tipo de movimiento
     * @param req 
     * @returns object
    */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn:EntityManager) => {
            const cnxTran: CnxInterface = {
                cnxConsulta: cnx.cnxConsulta,
                cnxProceso : conn 
            };

            const payload    = req.body as ConTipoMovProcesoInterface;

            const { codEmpresa ,nomTipoMov, abrTipoMov } = payload;

            const [tipoMovNombre] = await new ConTipoMovimientoComponent().getByNombre(
                cnxTran,
                codEmpresa,
                nomTipoMov
            );

            if(tipoMovNombre)
                throw new Error(REGISTRO_DUPLICADO_EN_TABLA("nombre"));

            const [tipoMovAbr] = await new ConTipoMovimientoComponent().getByAbreviatura(
                cnxTran,
                codEmpresa,
                abrTipoMov
            );

            if (tipoMovAbr)
                throw new Error(REGISTRO_DUPLICADO_EN_TABLA("abreviatura"));
            
            const codTipoMov = await new ConTipoMovimientoComponent().insert(cnxTran, payload);

            return {
                codTipoMov
            };
        });
    }

    /**
     * @description Actualizar tipo de movimiento
     * @param req 
     * @returns object
    */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codTipoMov        = Number(req.params.codTipoMov);

        const payload = req.body as ConTipoMovProcesoInterface;

        const { abrTipoMov, nomTipoMov } = payload;

        const [tipoMovNombre] = await new ConTipoMovimientoComponent().getByNombre(
            cnx,
            codEmpresa,
            nomTipoMov
        );

        if (tipoMovNombre && tipoMovNombre.codTipoMov !== codTipoMov)
            throw new Error(REGISTRO_DUPLICADO_EN_TABLA("nombre"));

        const [tipoMovAbr] = await new ConTipoMovimientoComponent().getByAbreviatura(
            cnx,
            codEmpresa,
            abrTipoMov
        );

        if (tipoMovAbr && tipoMovAbr.codTipoMov !== codTipoMov)
            throw new Error(REGISTRO_DUPLICADO_EN_TABLA("abreviatura"));

        await new ConTipoMovimientoComponent().update(
            cnx,
            codEmpresa,
            codTipoMov,
            payload
        );

        return {
            codTipoMov
        };
    }

    /**
     * @description Eliminar tipo de movimiento (forma logica) 
     * @param req 
     * @returns object
    */
    async delete(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codTipoMov        = Number(req.params.codTipoMov);

        await new ConTipoMovimientoComponent().delete(
            cnx,
            codEmpresa,
            codTipoMov
        );

        return {
            codTipoMov
        };
    }
}