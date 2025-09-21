import { Dica } from "../gerais/dicas.model";
import { Prioridade } from "../gerais/enum.model";
import { MiniTarefa } from "../gerais/mini-tarefa.model";

export interface Gasto {
  id: number;
  descricao: string;
  valor: number;
  data: Date;
  categoria?: string;
  miniTarefas?: MiniTarefa[];
  dicas?: Dica[];
  prioridade?: Prioridade;
}
