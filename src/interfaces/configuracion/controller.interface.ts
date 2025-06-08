import { Request } from "express";

export interface ControllerInterface {

    getAll(req: Request): any;
    
    insert(req: Request): any;

    update(req: Request): any;

    delete(req: Request): any;

}