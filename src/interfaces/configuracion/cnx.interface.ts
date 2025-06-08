import { EntityManager } from "typeorm";

export interface CnxInterface {
    cnxProceso : EntityManager;
	cnxConsulta: EntityManager;
}