import { celebrate, Joi } from "celebrate";
import { messages } from 'joi-translation-pt-br';



const criar = celebrate(
  {
    body: Joi.object().keys({
        nome: Joi.string().required(),
        descricao: Joi.string().required(),
        slug: Joi.string().required(),
        empresaId: Joi.string().required(),
    }),
  },
  {
    abortEarly: false,
    messages,
  },
);

const excluir = celebrate(
  {
    params: Joi.object().keys({
        id: Joi.string().required(),
    }),
  },
    {
    abortEarly: false,
    messages,
  },
);

export default {
  criar,
  excluir
}