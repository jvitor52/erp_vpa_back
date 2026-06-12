import { Request, Response } from 'express';
import { perfilServico } from "./perfil.servico";

export class PerfilController {
    async criar(req: Request, res: Response) {
        try {
            const { nome, descricao, slug, empresaId } = req.body;
            const perfil = await perfilServico.criar(nome, descricao, slug, empresaId);
            return res.status(201).json(perfil);
        } catch (error : any) {
            if (error.message === "Perfil com este slug já existe para esta empresa") {
                return res.status(404).json({ error: error.message });
            }
            return res.status(500).json({ error: error.message });
        }
    }

    async listar(req: Request, res: Response) {
        const empresaId = req.query.empresaId as string;
        const perfis = await perfilServico.listar(empresaId);
        return res.status(200).json(perfis);
    }

    async excluir(req: Request, res: Response) {
        const id = req.params.id as string;
        try {
            await perfilServico.excluir(id);
            return res.status(200).json({ message: "Perfil excluído com sucesso" });
        } catch (error : any) {
            if (error.message === "Perfil não encontrado") {
                return res.status(404).json({ error: error.message });
            }
            return res.status(500).json({ error: error.message });
        }
    }
}