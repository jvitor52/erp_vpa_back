import { prisma } from "../../config/prisma";

export class CidadeServico {
    static async listar() {
        const cidades = await prisma.cidade.findMany({
            orderBy: {
                nome: 'asc',
            },
        });
        return cidades;
    }

    static async criar(nome: string, estadoId: string) {
        const cidade = await prisma.cidade.create({
            data: {
                nome,
                estadoId,
            },
        });
        return cidade;
    }

    static async excluir(id: string) {
        const cidade = await prisma.cidade.findUnique({
            where: {
                id,
            },
        });
        if (!cidade) {
            throw new Error("Cidade não encontrada");
        }
        await prisma.cidade.delete({
            where: {
                id,
            },
        });
    }
    static async obterPorId(id: string) {
        const cidade = await prisma.cidade.findUnique({
            where: {
                id,
            },
        });
        if (!cidade) {
            throw new Error("Cidade não encontrada");
        }
        return cidade;
    }
}