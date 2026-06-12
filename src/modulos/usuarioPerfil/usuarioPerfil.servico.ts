import { prisma } from "../../config/prisma";

export class UsuarioPerfilServico {    
    static async criar(usuarioId: string, perfilId: string) {
        const usuarioPerfilExistente = await prisma.usuarioPerfil.findFirst({
            where: {
                usuarioId,
                perfilId,
            },
        });
        if (usuarioPerfilExistente) {
            throw new Error("Este perfil já está associado a este usuário");
        }
        const usuarioPerfil = await prisma.usuarioPerfil.create({
            data: {
                usuarioId,
                perfilId,
            },
        });
        return usuarioPerfil;
    }

    static async excluir(usuarioId: string, perfilId: string) {
        const usuarioPerfil = await prisma.usuarioPerfil.findFirst({
            where: {
                usuarioId,
                perfilId,
            },
        });
        if (!usuarioPerfil) {
            throw new Error("Associação entre usuário e perfil não encontrada");
        }
        await prisma.usuarioPerfil.delete({
            where: {
                usuarioId_perfilId: {
                    usuarioId,
                    perfilId,
                },
            },
        });
    }

    static async listarPorUsuario(usuarioId: string) {
        const perfis = await prisma.usuarioPerfil.findMany({
            where: {
                usuarioId,
            },
            include: {
                perfil: true,
            },
        });
        return perfis.map(up => up.perfil);
    }
}