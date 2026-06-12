import { Request, Response } from 'express';
import { PermissaoServido } from './permissao.servico';

export class PermissaoController {
    async criar(req: Request, res: Response) {
        const { codigo, descricao } = req.body; 

        try {
            const permissao = await PermissaoServido.criar(codigo, descricao);

            return res.status(201).json(permissao);
        } catch (error : any) {
            if (error.message === "Permissão já existe") {
                return res.status(400).json({ error: error.message });
            }
            return res.status(500).json({ error: error.message });
        }
    }

    async listar(req: Request, res: Response) {
        try {
            const permissoes = await PermissaoServido.listar();
            return res.status(200).json(permissoes);
        } catch (error : any) {
            return res.status(500).json({ error: error.message });
        }
    }

    async excluir(req: Request, res: Response) {
        const id = req.params.id as string; 
        try {
            await PermissaoServido.deletar(id);
            return res.status(200).json({ message: "Permissão deletada com sucesso" });
        } catch (error : any) {
            if (error.message === "Permissão não encontrada") {
                return res.status(404).json({ error: error.message });
            }
            return res.status(500).json({ error: error.message });
        }
    }
}