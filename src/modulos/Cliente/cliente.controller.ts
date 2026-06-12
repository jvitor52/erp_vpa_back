import { Request, Response } from 'express';
import { ClienteServico } from "./cliente.servico";

export class ClienteController {
    async criar(req: Request, res: Response) {
        try {
            const { nome, documento, cidadeId, empresaId, telefone, email } = req.body;
            const cliente = await ClienteServico.criar(nome, documento, cidadeId, empresaId, telefone, email);
            return res.status(201).json(cliente);
        } catch (error : any) {
            if (error.message === "Cliente não encontrado") {
                return res.status(404).json({ error: error.message });
            }
            if (error.message === "Cidade não encontrada") {
                return res.status(404).json({ error: error.message });
            }
            if (error.message === "Empresa não encontrada") {
                return res.status(404).json({ error: error.message });
            }
            if (error.message === "Cliente com este documento já existe") {
                return res.status(409).json({ error: error.message });
            }
            return res.status(500).json({ error: error.message });
        }
    }

    async listar(req: Request, res: Response) {
        const clientes = await ClienteServico.listar();
        return res.json(clientes);
    }
    
    async excluir(req: Request, res: Response) {
        const id = req.params.id as string;
        try {
            await ClienteServico.excluir(id);
            return res.status(200).json({ message: "Cliente excluído com sucesso" });
        } catch (error : any) {
            if (error.message === "Cliente não encontrado") {
                return res.status(404).json({ error: error.message });
            }
            return res.status(500).json({ error: error.message });
        }
    }
}