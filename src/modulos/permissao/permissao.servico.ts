import { prisma } from "../../config/prisma";

export class PermissaoServido {
    static async criar(codigo: string, descricao: string) {
        const existe = await prisma.permissao.findUnique({
            where: {
                codigo,
            },
        });

        if (existe) {
            throw new Error("Permissão já existe");
        }

        return await prisma.permissao.create({
            data: {
                codigo,
                descricao,
            },
        }); 

    }

    static async listar() {
        return await prisma.permissao.findMany();
    }

    static async deletar(id: string) {
        const existe = await prisma.permissao.findUnique({
            where: {
                id,
            },
        });

        if (!existe) {
            throw new Error("Permissão não encontrada");
        }
        
        return await prisma.permissao.delete({
            where: {
                id,
            },
        });
    }

}