import { prisma } from "../../config/prisma";

export class UnidadeServico{
    static async listar() {
        const unidades = await prisma.unidadeMedida.findMany({
            orderBy: {
                sigla: 'asc',    
            },
        });
        return unidades;
    }

    static async criar(sigla: string, descricao: string) {
        const unidadeExistente = await prisma.unidadeMedida.findFirst({
            where: {
                sigla,
            },
        });
        if (unidadeExistente) {
            throw new Error("Unidade de medida com esta sigla já existe");
        }
        const unidade = await prisma.unidadeMedida.create({
            data: {
                sigla,
                descricao,
            },
        });
        return unidade;
    }

    static async excluir(id: string) {
        const unidade = await prisma.unidadeMedida.findUnique({
            where: {
                id,
            },
        });
        if (!unidade) { 
            throw new Error("Unidade de medida não encontrada");
        }
        await prisma.unidadeMedida.delete({
            where: {
                id,
            },
        });
    }

    static async obterPorId(id: string) {
        const unidade = await prisma.unidadeMedida.findUnique({
            where: {
                id,
            },
        });
        if (!unidade) {
            throw new Error("Unidade de medida não encontrada");
        }
        return unidade;
    }
}