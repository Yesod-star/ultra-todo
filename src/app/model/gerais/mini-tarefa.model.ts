export interface MiniTarefa {
  id: number;
  titulo: string;
  descricao?: string;
  concluido: boolean;
  missaoId?: number;
  viagemId?: number;
  dicaId?: number;
  localId?: number;
  atividadeId?: number;
  gastoId?: number;
  investimentoId?: number;
  objetivoId?: number;
}
