import { Dica } from "../gerais/dicas.model";
import { Prioridade } from "../gerais/enum.model";
import { MiniTarefa } from "../gerais/mini-tarefa.model";

export interface Local {
  id: number;
  nome: string;
  endereco?: string;
  visitado: boolean;
  preco?: number;
  miniTarefas?: MiniTarefa[];
  dicas?: Dica[];
  prioridade?: Prioridade;
}
