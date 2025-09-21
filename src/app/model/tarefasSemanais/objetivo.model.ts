import { Dica } from '../gerais/dicas.model';
import { Prioridade } from '../gerais/enum.model';
import { MiniTarefa } from '../gerais/mini-tarefa.model';

export interface Objetivo {
  id: number;
  titulo: string;
  descricao?: string;
  prazo: Date;
  concluido: boolean;
  miniTarefas?: MiniTarefa[];
  dicas?: Dica[];
  prioridade?: Prioridade;
}
