import { Dica } from "../gerais/dicas.model";
import { Prioridade } from "../gerais/enum.model";
import { MiniTarefa } from "../gerais/mini-tarefa.model";

export interface Investimento {
  id: number;
  nome: string;
  valor: number;
  retornoEsperado?: number;
  prazoSemanas: number;
  data: Date;
  miniTarefas?: MiniTarefa[];
  dicas?: Dica[];
  prioridade?: Prioridade;
}
