import { PaginacionInterface } from '../interfaces/configuracion/paginacion.interface';

export const getPaginacionYFiltrosHelper = (query: any) => {
    try {
        let {
            orderBy,
            order,
            limit,
            offset,
            ...filtros
        } = query;

        orderBy = orderBy || '';
        order   = order   || 'ASC';

        const paginacion: PaginacionInterface = { 
            orderBy,
            order,
            limit, 
            offset
        };
        
        return { 
            filtros,
            paginacion
        };
    } catch (error) {
        throw error;
    }
};