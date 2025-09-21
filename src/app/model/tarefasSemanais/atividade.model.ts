import { Dica } from '../gerais/dicas.model';
import { Prioridade } from '../gerais/enum.model';
import { MiniTarefa } from '../gerais/mini-tarefa.model';

export interface Atividade {
  id: number;
  titulo: string;
  descricao?: string;
  data: Date;
  concluido: boolean;
  miniTarefas?: MiniTarefa[];
  dicaTarefas?: Dica[];
  prioridade?: Prioridade;
}
