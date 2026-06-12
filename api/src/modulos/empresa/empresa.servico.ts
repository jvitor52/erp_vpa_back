import { prisma } from "../../config/prisma";

export class EmpresaServico {
    static async listarEmpresas() {
        const empresas = await prisma.empresa.findMany({
            orderBy: {
                nome: 'asc',
            },
        });
        return empresas;
    }

    static async criarEmpresa(nome: string, documento: string) {
        const empresa = await prisma.empresa.create({
            data: {
                nome,
                documento,
            },
        });
        return empresa;
    }
    static async excluirEmpresa(id: string) {
        const empresa = await prisma.empresa.findUnique({
            where: {
                id,
            },
        });
        if (!empresa) {
            throw new Error("Empresa não encontrada");
        }
        await prisma.empresa.delete({
            where: {
                id,
            },
        });
    }
    static async obterEmpresaPorId(id: string) {
        const empresa = await prisma.empresa.findUnique({
            where: {
                id,
            },
        });
        if (!empresa) {
            throw new Error("Empresa não encontrada");
        }
        return empresa;
    }
    // Aqui você pode adicionar métodos relacionados à lógica de negócios da empresa
    // Por exemplo, métodos para validar dados, processar informações, etc.
}