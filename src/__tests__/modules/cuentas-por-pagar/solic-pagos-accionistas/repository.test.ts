import { EntityManager } from 'typeorm';
import CxpSolicPagosAccionistasRepository from '../../../../modules/cuentas-por-pagar/solic-pagos-accionistas/repository';

describe('CxpSolicPagosAccionistasRepository', () => {
    let repository: CxpSolicPagosAccionistasRepository;
    let mockEntityManager: Partial<EntityManager>;

    beforeEach(() => {
        jest.clearAllMocks();
        repository = new CxpSolicPagosAccionistasRepository();
        mockEntityManager = {
            query: jest.fn(),
        };
    });

    // =========================================================================
    // getEstadoCierreMes
    // =========================================================================
    describe('getEstadoCierreMes', () => {
        it('debe retornar el estado del cierre contable cuando existe registro', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([{ estado: 'C' }]);

            const result = await repository.getEstadoCierreMes(
                mockEntityManager as EntityManager, 1, 2026, 3
            );

            expect(result).toEqual([{ estado: 'C' }]);
            expect(mockEntityManager.query).toHaveBeenCalledTimes(1);
            const queryStr = (mockEntityManager.query as jest.Mock).mock.calls[0][0] as string;
            expect(queryStr).toContain('con_cierre_contable');
            expect(queryStr).toContain('1');
            expect(queryStr).toContain('2026');
            expect(queryStr).toContain('3');
        });

        it('debe retornar arreglo vacío cuando no existe cierre para el periodo', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([]);

            const result = await repository.getEstadoCierreMes(
                mockEntityManager as EntityManager, 1, 2025, 12
            );

            expect(result).toEqual([]);
        });

        it('debe propagar error si la query falla', async () => {
            (mockEntityManager.query as jest.Mock).mockRejectedValue(new Error('SQL Error'));

            await expect(
                repository.getEstadoCierreMes(mockEntityManager as EntityManager, 1, 2026, 3)
            ).rejects.toThrow('SQL Error');
        });
    });

    // =========================================================================
    // getTipoComprobanteByCod
    // =========================================================================
    describe('getTipoComprobanteByCod', () => {
        it('debe retornar el nombre corto del tipo de comprobante', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([{ nomCorto: 'FAC' }]);

            const result = await repository.getTipoComprobanteByCod(
                mockEntityManager as EntityManager, 1, 5
            );

            expect(result).toEqual([{ nomCorto: 'FAC' }]);
            const queryStr = (mockEntityManager.query as jest.Mock).mock.calls[0][0] as string;
            expect(queryStr).toContain('sri_tipo_comprobante');
            expect(queryStr).toContain('nom_corto');
        });

        it('debe retornar arreglo vacío cuando no existe el tipo de comprobante', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([]);

            const result = await repository.getTipoComprobanteByCod(
                mockEntityManager as EntityManager, 1, 999
            );

            expect(result).toEqual([]);
        });

        it('debe propagar error si la query falla', async () => {
            (mockEntityManager.query as jest.Mock).mockRejectedValue(new Error('Connection lost'));

            await expect(
                repository.getTipoComprobanteByCod(mockEntityManager as EntityManager, 1, 5)
            ).rejects.toThrow('Connection lost');
        });
    });

    // =========================================================================
    // getMontoVale
    // =========================================================================
    describe('getMontoVale', () => {
        it('debe retornar el monto del vale por liquidar', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([{ monto: 150.50 }]);

            const result = await repository.getMontoVale(
                mockEntityManager as EntityManager, 1, 10
            );

            expect(result).toEqual([{ monto: 150.50 }]);
            const queryStr = (mockEntityManager.query as jest.Mock).mock.calls[0][0] as string;
            expect(queryStr).toContain('cxp_movimiento_caja');
            expect(queryStr).toContain('cod_vale_caja');
        });

        it('debe retornar arreglo vacío cuando no existe el vale', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([]);

            const result = await repository.getMontoVale(
                mockEntityManager as EntityManager, 1, 999
            );

            expect(result).toEqual([]);
        });

        it('debe propagar error si la query falla', async () => {
            (mockEntityManager.query as jest.Mock).mockRejectedValue(new Error('Timeout'));

            await expect(
                repository.getMontoVale(mockEntityManager as EntityManager, 1, 10)
            ).rejects.toThrow('Timeout');
        });
    });

    // =========================================================================
    // getProveedorByCod
    // =========================================================================
    describe('getProveedorByCod', () => {
        it('debe retornar nombre comercial y nombre completo del proveedor', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([
                { nomComercial: 'Empresa ABC', nombreCompleto: 'Juan Pérez' }
            ]);

            const result = await repository.getProveedorByCod(
                mockEntityManager as EntityManager, 1, 5
            );

            expect(result).toEqual([
                { nomComercial: 'Empresa ABC', nombreCompleto: 'Juan Pérez' }
            ]);
            const queryStr = (mockEntityManager.query as jest.Mock).mock.calls[0][0] as string;
            expect(queryStr).toContain('cxp_proveedores');
            expect(queryStr).toContain('persona');
        });

        it('debe retornar arreglo vacío cuando no existe el proveedor', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([]);

            const result = await repository.getProveedorByCod(
                mockEntityManager as EntityManager, 1, 999
            );

            expect(result).toEqual([]);
        });

        it('debe propagar error si la query falla', async () => {
            (mockEntityManager.query as jest.Mock).mockRejectedValue(new Error('SQL Error'));

            await expect(
                repository.getProveedorByCod(mockEntityManager as EntityManager, 1, 5)
            ).rejects.toThrow('SQL Error');
        });
    });

    // =========================================================================
    // getEmpleadoByCod
    // =========================================================================
    describe('getEmpleadoByCod', () => {
        it('debe retornar nombre comercial y nombre completo del empleado', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([
                { nomComercial: '', nombreCompleto: 'María López' }
            ]);

            const result = await repository.getEmpleadoByCod(
                mockEntityManager as EntityManager, 1, 3
            );

            expect(result).toEqual([
                { nomComercial: '', nombreCompleto: 'María López' }
            ]);
            const queryStr = (mockEntityManager.query as jest.Mock).mock.calls[0][0] as string;
            expect(queryStr).toContain('rol_empleado');
            expect(queryStr).toContain('persona');
        });

        it('debe retornar arreglo vacío cuando no existe el empleado', async () => {
            (mockEntityManager.query as jest.Mock).mockResolvedValue([]);

            const result = await repository.getEmpleadoByCod(
                mockEntityManager as EntityManager, 1, 999
            );

            expect(result).toEqual([]);
        });

        it('debe propagar error si la query falla', async () => {
            (mockEntityManager.query as jest.Mock).mockRejectedValue(new Error('SQL Error'));

            await expect(
                repository.getEmpleadoByCod(mockEntityManager as EntityManager, 1, 3)
            ).rejects.toThrow('SQL Error');
        });
    });

    // =========================================================================
    // Métodos no implementados
    // =========================================================================
    describe('métodos no implementados', () => {
        it('getAll debe lanzar error "Method not implemented."', () => {
            expect(() => repository.getAll(mockEntityManager as EntityManager, ''))
                .toThrow('Method not implemented.');
        });

        it('insert debe lanzar error "Method not implemented."', () => {
            expect(() => repository.insert(mockEntityManager as EntityManager, {}))
                .toThrow('Method not implemented.');
        });

        it('update debe lanzar error "Method not implemented."', () => {
            expect(() => repository.update(mockEntityManager as EntityManager, 1, 1, {}))
                .toThrow('Method not implemented.');
        });

        it('delete debe lanzar error "Method not implemented."', () => {
            expect(() => repository.delete(mockEntityManager as EntityManager, 1, 1, {}))
                .toThrow('Method not implemented.');
        });
    });
});
