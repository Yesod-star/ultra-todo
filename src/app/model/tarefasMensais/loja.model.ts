import { Dica } from "../gerais/dicas.model";
import { MiniTarefa } from "../gerais/mini-tarefa.model";
import { Loja_Compra } from "./loja-compra.model";

export interface Loja {
  id: number;
  nome: string;
  endereco?: string;
  site?: string;
  lojaCompra?: Loja_Compra[];
  miniTarefas?: MiniTarefa[];
  dicas?: Dica[];
}
