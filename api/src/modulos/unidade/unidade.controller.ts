import { Request, Response } from 'express';
import { UnidadeServico } from "./unidade.servico";

export class UnidadeController {
  async criar(req: Request, res: Response) {
    const { sigla, descricao } = req.body;
    try {
      const unidade = await UnidadeServico.criar(sigla, descricao);
      return res.status(201).json(unidade);
    } catch (error: any) {
      if (error.message === "Unidade já existe") {
        return res.status(409).json({ error: error.message });
      }
        return res.status(500).json({ error: error.message });
    }
  }

    async listar(req: Request, res: Response) {
        const unidades = await UnidadeServico.listar();
        return res.json(unidades);
    }

    async excluir(req: Request, res: Response) {
        const id = req.params.id as string;
        try {            
            await UnidadeServico.excluir(id);
            return res.status(200).json({ message: "Unidade excluída com sucesso" });
        } catch (error : any) {
            if (error.message === "Unidade não encontrada") {
                return res.status(404).json({ error: error.message });
            }
            return res.status(500).json({ error: error.message });
        }
    }
}

