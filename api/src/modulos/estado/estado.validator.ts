import { celebrate, Joi } from "celebrate";
import { messages } from 'joi-translation-pt-br';



const criarEstado = celebrate(
  {
    body: Joi.object().keys({
      nome: Joi.string().required(),
      uf: Joi.string().required(),
    }),
  },
  {
    abortEarly: false,
    messages,
  },
);

export default {
  criarEstado
}