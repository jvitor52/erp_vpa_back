import { Request, Response } from 'express';
import { EmpresaServico } from './empresa.servico';

export class EmpresaController {
    async criar(req: Request, res: Response) {
        try {
          const { nome, documento } = req.body;
    
          const empresa = await EmpresaServico.criarEmpresa(nome, documento);
    
          return res.status(201).json(empresa);
        } catch (error) {
          return res.status(500).json({
            mensagem: 'Erro ao cadastrar empresa',
          });
        }
    }
    
    async listar(req: Request, res: Response) {
        const empresas = await EmpresaServico.listarEmpresas();

        return res.json(empresas);
    }

    async excluir(req: Request, res: Response) {
        const id = req.params.id as string;

        try {
            const empresa = await EmpresaServico.obterEmpresaPorId(id);
            if(!empresa) {
                return res.status(404).json({
                    mensagem: 'Empresa não encontrada',
                });
            }
            await EmpresaServico.excluirEmpresa(id);
            return res.status(200).send({msg:"Empresa excluída com sucesso"});
        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao excluir empresa',
            });
        }
    }
}