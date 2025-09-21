import { CategoriaDica } from "./enum.model";

export interface Dica {
  id: number;
  titulo: string;
  conteudo: string;
  categoria: CategoriaDica;
  missaoId?: number;
  viagemId?: number;
  compraId?: number;
  dicaId?: number;
  localId?: number;
  atividadeId?: number;
  gastoId?: number;
  investimentoId?: number;
  objetivoId?: number;
}
