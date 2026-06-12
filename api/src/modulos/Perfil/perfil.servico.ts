import { prisma } from "../../config/prisma";

export class perfilServico{
    static async criar(nome: string, descricao: string, slug: string, empresaId: string) {
         const estadoExistente = await prisma.perfil.findFirst({
              where: {
                slug,
                empresaId,
              },
            });
        if (estadoExistente) {
            throw new Error("Perfil com este slug já existe para esta empresa");
        }
        const perfil = await prisma.perfil.create({
            data: {
                nome,
                descricao,
                slug,
                empresaId,
            },
        });
        return perfil;
    }

    static async listar(empresaId: string) {
        return prisma.perfil.findMany({
            where: {
                empresaId,
            },
            orderBy: {
                nome: 'asc',
            },
        });
    }

    static async excluir(id: string) {
        const perfil = await prisma.perfil.findUnique({
            where: {
                id,
            },
        });
        if (!perfil) {
            throw new Error("Perfil não encontrado");
        }
        return prisma.perfil.delete({
            where: {
                id,
            },
        });
    }
}