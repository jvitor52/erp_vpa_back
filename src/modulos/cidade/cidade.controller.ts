import { Request, Response } from 'express';
import { CidadeServico } from './cidade.servico';

export class CidadeController {
    async criar(req: Request, res: Response) {
        try {
          const { nome, estadoId } = req.body;
    
          const cidade = await CidadeServico.criar(nome, estadoId);
    
          return res.status(201).json(cidade);
        } catch (error) {
          return res.status(500).json({
            mensagem: 'Erro ao cadastrar cidade',
          });
        }
    }

    async listar(req: Request, res: Response) {
        const cidades = await CidadeServico.listar();

        return res.json(cidades);
    }

    async excluir(req: Request, res: Response) {
        const id = req.params.id as string;
        const cidade = await CidadeServico.obterPorId(id);
        if(!cidade) {
            return res.status(404).json({
                mensagem: 'Cidade não encontrada',
            });
        }
        await CidadeServico.excluir(id);
        return res.status(204).send();
    }
  }