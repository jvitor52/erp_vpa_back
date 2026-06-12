import { prisma } from '../../config/prisma';

interface CriarEstadoDTO {
  nome: string;
  uf: string;
}

export class EstadoService {
  static async criar({ nome, uf }: CriarEstadoDTO) {
    const estadoExistente = await prisma.estado.findFirst({
      where: {
        uf,
      },
    });

    if (estadoExistente) {
      throw new Error('UF já cadastrada');
    }

    const estado = await prisma.estado.create({
      data: {
        nome,
        uf,
      },
    });

    return estado;
  }

  static async listar() {
    return prisma.estado.findMany({
      orderBy: {
        nome: 'asc',
      },
    });
  }

  static async excluir(id: string) {
    const estado = await prisma.estado.findUnique({
      where: {
        id,
      },
    });
    if (!estado) {
      throw new Error("Estado não encontrado");
    }
    await prisma.estado.delete({
      where: {
        id,
      },
    });
  }
}