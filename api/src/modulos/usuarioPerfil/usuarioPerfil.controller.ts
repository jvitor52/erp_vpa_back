import { Request, Response } from 'express';
import { UsuarioPerfilServico } from "./usuarioPerfil.servico";

export class UsuarioPerfilController {
    async listar(req: Request, res: Response) {
       try {
            const usuarioId = req.params.usuarioId as string;
            const perfis = await UsuarioPerfilServico.listarPorUsuario(usuarioId);
            return res.json(perfis);
       } catch (error: any) {
            return res.status(500).json({ error: error.message });
       }
    }

    async criar(req: Request, res: Response) {
        const { usuarioId, perfilId } = req.body;
        try {
            const usuarioPerfil = await UsuarioPerfilServico.criar(usuarioId, perfilId);
            return res.status(201).json(usuarioPerfil);
        } catch (error: any) {
            if (error.message === "Este perfil já está associado a este usuário") {
                return res.status(409).json({ error: error.message });
            }
            return res.status(500).json({ error: error.message });
        }
    }

    async excluir(req: Request, res: Response) {
        const { usuarioId, perfilId } = req.body;
        try {
            await UsuarioPerfilServico.excluir(usuarioId, perfilId);
            return res.status(200).json({ message: "Associação entre usuário e perfil excluída com sucesso" });
        } catch (error: any) {
            if (error.message === "Associação entre usuário e perfil não encontrada") {
                return res.status(404).json({ error: error.message });
            }
            return res.status(500).json({ error: error.message });
        }   
    }
}