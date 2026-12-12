import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import {
  CandidatoDoutorado,
  CandidatoMestrado,
} from "../../database/schema.js";
import { notaMestradoInputSchema } from "../nota/index.js";

// O frontend envia Date serializado como string ISO; vazio/ausente permanece NULL.
const dataInscricaoSchema = z.coerce.date().nullish();

export const uploadCandidatosMestradoSchema = z.array(
  createInsertSchema(CandidatoMestrado, {
    numeroInscricao: (schema) => schema.min(1),
  })
    .omit({ id: true, tipoCurso: true })
    .extend({
      dataInscricao: dataInscricaoSchema,
      notas: notaMestradoInputSchema.omit({ notaEtapaII: true }).nullish(),
    }),
);

export type UploadCandidatosMestradoInput = z.infer<
  typeof uploadCandidatosMestradoSchema
>;

export const uploadCandidatosDoutoradoSchema = z.array(
  createInsertSchema(CandidatoDoutorado, {
    numeroInscricao: (schema) => schema.min(1),
  })
    .omit({ id: true, tipoCurso: true })
    .extend({
      dataInscricao: dataInscricaoSchema,
      notas: z
        .object({
          msc: z.number().optional(),
          areaFormacaoGraduacao: z.string().nullish(),
          conceitoCapesMestrado: z.number().nullish(),
          a1a2a3a4: z.number().optional(),
          b1b2b3b4: z.number().optional(),
          anteprojetoLink: z.string().nullish(),
        })
        .nullish(),
    }),
);

export type UploadCandidatosDoutoradoInput = z.infer<
  typeof uploadCandidatosDoutoradoSchema
>;
