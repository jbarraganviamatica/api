export interface PaginacionInterface {
    orderBy: string;
    order  : 'ASC' | 'DESC';
    limit  : number;
    offset : number;
}