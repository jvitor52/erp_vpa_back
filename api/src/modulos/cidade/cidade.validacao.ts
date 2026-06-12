import { celebrate, Joi } from "celebrate";
import { messages } from 'joi-translation-pt-br';



const criarCidade = celebrate(
  {
    body: Joi.object().keys({
      nome: Joi.string().required(),
      estadoId: Joi.string().required(),
    }),
  },
  {
    abortEarly: false,
    messages,
  },
);

export default {
  criarCidade
}