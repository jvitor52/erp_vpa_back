import { Request, Response } from 'express';
import { AutenticacaoServico } from "./autenticacao.servico";

export class AutenticacaoController {
    async login(req: Request, res: Response) {
        const { email, senha, empresa } = req.body;
        const resultado = await AutenticacaoServico.login({
            email,
            senha,
            empresa
        });

        return res.json(resultado);

    }
}