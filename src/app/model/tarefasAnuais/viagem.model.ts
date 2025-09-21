import { Dica } from '../gerais/dicas.model';
import { Prioridade } from '../gerais/enum.model';
import { MiniTarefa } from '../gerais/mini-tarefa.model';
import { Local } from './viagemlocal.model';

export interface Viagem {
  id: number;
  titulo: string;
  descricao?: string;
  ano: number;
  locais?: Local[];
  miniTarefas?: MiniTarefa[];
  dicas?: Dica[];
  prioridade?: Prioridade;
}
