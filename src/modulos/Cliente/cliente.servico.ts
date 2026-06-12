import { prisma } from "../../config/prisma";
import { CidadeServico } from "../cidade/cidade.servico";
import { EmpresaServico } from "../empresa/empresa.servico";

export class ClienteServico {
    static async listar() {
        const clientes = await prisma.cliente.findMany({
            orderBy: {
                nome: 'asc',
            },
        });
        return clientes;
    }

    static async criar(nome: string, documento: string, cidadeId: string, empresaId: string, telefone: string | undefined, email: string | undefined) {
        const cidade = await CidadeServico.obterPorId(cidadeId);
        if (!cidade) {
            throw new Error("Cidade não encontrada");
        }
        const empresa = await EmpresaServico.obterEmpresaPorId(empresaId);
        if (!empresa) {
            throw new Error("Empresa não encontrada");
        }
        const clienteExistente = await prisma.cliente.findFirst({
            where: {
                documento,
            },        
        });
        if (clienteExistente) {
            throw new Error("Cliente com este documento já existe");
        }
        const cliente = await prisma.cliente.create({
            data: {
                nome,
                documento,
                cidadeId,
                empresaId,
                telefone,
                email,
            },
        });
        return cliente;
    }

    static async excluir(id: string) {
        const cliente = await prisma.cliente.findUnique({
            where: {
                id,
            },
        });
        if (!cliente) {
            throw new Error("Cliente não encontrado");
        }
        await prisma.cliente.delete({
            where: {
                id,
            },
        });
    }
    static async obterPorId(id: string) {
        const cliente = await prisma.cliente.findUnique({
            where: {
                id,
            },
        }); 
        if (!cliente) {
            throw new Error("Cliente não encontrado");
        }
        return cliente;
    }

}