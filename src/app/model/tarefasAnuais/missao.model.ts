import { MiniTarefa } from '../gerais/mini-tarefa.model';
import { Dica } from '../gerais/dicas.model';
import { Prioridade } from '../gerais/enum.model';

export interface Missao {
  id: number;
  titulo: string;
  descricao?: string;
  ano: number;
  data: Date;
  concluido: boolean;
  miniTarefas?: MiniTarefa[];
  dicas?: Dica[];
  prioridade?: Prioridade;
}
