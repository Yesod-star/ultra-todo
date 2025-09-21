import { Dica } from "../gerais/dicas.model";
import { Prioridade } from "../gerais/enum.model";
import { MiniTarefa } from "../gerais/mini-tarefa.model";
import { Loja_Compra } from "./loja-compra.model";

export interface Compra {
  id: number;
  item: string;
  quantidade: number;
  precoEstimado: number;
  concluido: boolean;
  lojaCompra?: Loja_Compra[];
  data: Date;
  miniTarefas?: MiniTarefa[];
  dicas?: Dica[];
  prioridade?: Prioridade;
}
