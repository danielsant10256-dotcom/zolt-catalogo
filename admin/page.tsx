"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface Item {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
}

const categorias = [
  "Cortes",
  "Barbas",
  "Sobrancelha",
  "Produtos",
  "Combos",
];

export default function Admin() {
  const [itens, setItens] = useState<Item[]>([]);
  const [categoria, setCategoria] = useState("Cortes");
  const [filtro, setFiltro] = useState("Todos");
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [formAberto, setFormAberto] = useState(false);
  const [editando, setEditando] = useState<number | null>(null);

  // CARREGAR ITENS
  useEffect(() => {
    async function carregarItens() {
      const { data, error } = await supabase
        .from("itens")
        .select("*")
        .order("id", { ascending: false });
      
      if (error) {
        console.error(error);
        alert("Erro ao carregar catálogo: " + error.message);
      } else {
        setItens(data || []);
      }
      setCarregando(false);
    }
    
    carregarItens();
  }, []);

  // FORMATAR DINHEIRO
  const dinheiro = (valor: number) =>
    valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  // LIMPAR FORMULÁRIO
  function limpar() {
    setNome("");
    setDescricao("");
    setPreco("");
    setCategoria("Cortes");
    setEditando(null);
    setFormAberto(false);
  }

  // CADASTRAR OU EDITAR
  async function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    
    const novo = {
      nome: nome.trim(),
      descricao: descricao.trim(),
      preco: Number(preco),
      categoria,
    };

    if (!novo.nome || !novo.descricao || preco === "" || !Number.isFinite(novo.preco) || novo.preco < 0) {
      alert("Preencha todos os campos corretamente.");
      return;
    }

    if (editando !== null) {
      const { error } = await supabase
        .from("itens")
        .update(novo)
        .eq("id", editando);
      
      if (error) {
        alert("Erro ao editar item: " + error.message);
        return;
      }
      
      setItens((atual) =>
        atual.map((item) =>
          item.id === editando ? { ...item, ...novo } : item
        )
      );
      alert("Item atualizado com sucesso!");
    } else {
      const { data, error } = await supabase
        .from("itens")
        .insert([novo])
        .select()
        .single();
      
      if (error) {
        alert("Erro ao cadastrar item: " + error.message);
        return;
      }
      
      setItens((atual) => [data as Item, ...atual]);
      alert("Item cadastrado com sucesso!");
    }
    
    limpar();
  }

  // EDITAR ITEM
  function editar(item: Item) {
    setNome(item.nome);
    setDescricao(item.descricao);
    setPreco(String(item.preco));
    setCategoria(item.categoria);
    setEditando(item.id);
    setFormAberto(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // EXCLUIR ITEM
  async function excluir(id: number) {
    if (!confirm("Deseja realmente excluir este item?")) {
      return;
    }
    
    const { error } = await supabase
      .from("itens")
      .delete()
      .eq("id", id);
    
    if (error) {
      alert("Erro ao excluir item: " + error.message);
      return;
    }
    
    setItens((atual) =>
      atual.filter((item) => item.id !== id)
    );
    alert("Item excluído com sucesso!");
  }

  // FILTRAR
  const filtrados =
    filtro === "Todos"
      ? itens
      : itens.filter((item) => item.categoria === filtro);

  const campo =
    "w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-500 transition";

  return (
    <main className="min-h-screen bg-[#0c0c0c] text-white">
      <header className="border-b border-white/10 bg-[#111]">
        <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black tracking-[0.2em]">
              ZOLT<span className="text-yellow-500">.</span>
            </h1>
            <p className="text-gray-500 text-xs tracking-widest mt-1">
              BARBEARIA
            </p>
          </div>
          <div className="text-right">
            <span className="text-yellow-500 text-xs font-bold tracking-widest">
              PAINEL ADMINISTRATIVO
            </span>
            <p className="text-gray-500 text-xs mt-1">
              Gerenciamento do catálogo
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="mb-9">
          <p className="text-yellow-500 text-xs font-bold tracking-[0.3em] mb-3">
            ÁREA DE GERENCIAMENTO
          </p>
          <h2 className="text-3xl md:text-4xl font-black">
            Bem-vindo ao painel.
          </h2>
          <p className="text-gray-400 mt-2">
            Organize os serviços e produtos da sua barbearia.
          </p>
        </div>

        {/* INDICADORES */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-[#181818] border border-white/10 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">Total de itens</p>
            <p className="text-3xl font-black text-yellow-500 mt-2">
              {itens.length}
            </p>
            <p className="text-gray-500 text-xs mt-1">Cadastrados</p>
          </div>
          <div className="bg-[#181818] border border-white/10 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">Categorias</p>
            <p className="text-3xl font-black mt-2">
              {categorias.length}
            </p>
            <p className="text-gray-500 text-xs mt-1">Disponíveis</p>
          </div>
          <div className="bg-[#181818] border border-white/10 rounded-2xl p-5 col-span-2 md:col-span-1">
            <p className="text-gray-400 text-sm">Itens em Cortes</p>
            <p className="text-3xl font-black mt-2">
              {itens.filter((item) => item.categoria === "Cortes").length}
            </p>
            <p className="text-gray-500 text-xs mt-1">Na categoria Cortes</p>
          </div>
        </div>

        {/* CATÁLOGO */}
        <div className="flex justify-between items-center mb-5 gap-3">
          <div>
            <h3 className="text-xl font-bold">Catálogo</h3>
            <p className="text-gray-500 text-sm">
              Gerencie seus itens.
            </p>
          </div>
          <button
            onClick={() => {
              if (formAberto) {
                limpar();
              } else {
                setFormAberto(true);
              }
            }}
            className="bg-yellow-500 text-black font-black px-5 py-3 rounded-xl hover:bg-yellow-400 transition"
          >
            {formAberto ? "FECHAR" : "+ ADICIONAR"}
          </button>
        </div>

        {/* FORMULÁRIO */}
        {formAberto && (
          <section className="bg-[#181818] border border-yellow-500/30 rounded-2xl p-6 md:p-8 mb-9">
            <div className="mb-7">
              <p className="text-yellow-500 text-xs font-bold tracking-widest">
                {editando !== null ? "EDIÇÃO" : "NOVO CADASTRO"}
              </p>
              <h3 className="text-2xl font-bold mt-2">
                {editando !== null ? "Editar item" : "Adicionar ao catálogo"}
              </h3>
            </div>
            <form
              onSubmit={salvar}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <div>
                <label className="text-gray-400 text-sm block mb-2">
                  Nome do item
                </label>
                <input
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: Degradê"
                  className={campo}
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">
                  Categoria
                </label>
                <select
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className={campo}
                >
                  {categorias.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">
                  Preço em reais
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)}
                  placeholder="50.00"
                  className={campo}
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">
                  Descrição
                </label>
                <input
                  required
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Descreva o serviço"
                  className={campo}
                />
              </div>
              <div className="md:col-span-2 flex gap-3 flex-wrap mt-2">
                <button
                  type="submit"
                  className="bg-yellow-500 text-black font-black px-7 py-3 rounded-xl hover:bg-yellow-400"
                >
                  {editando !== null
                    ? "SALVAR ALTERAÇÕES"
                    : "CADASTRAR ITEM"}
                </button>
                <button
                  type="button"
                  onClick={limpar}
                  className="bg-[#303030] text-white px-7 py-3 rounded-xl font-bold"
                >
                  CANCELAR
                </button>
              </div>
            </form>
          </section>
        )}

        {/* FILTROS */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-5">
          {["Todos", ...categorias].map((cat) => (
            <button
              key={cat}
              onClick={() => setFiltro(cat)}
              className={`whitespace-nowrap px-5 py-3 rounded-full text-sm font-bold transition ${
                filtro === cat
                  ? "bg-yellow-500 text-black"
                  : "bg-[#202020] text-gray-400 border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* LISTA */}
        {carregando ? (
          <div className="text-center py-12 text-gray-400">
            Carregando catálogo...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtrados.map((item) => (
              <article
                key={item.id}
                className="bg-[#181818] border border-white/10 rounded-2xl p-6 hover:border-yellow-500/50 transition"
              >
                <div className="flex justify-between items-start gap-3">
                  <span className="bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded-full text-xs font-bold">
                    {item.categoria}
                  </span>
                  <span className="text-gray-500 text-xs">
                    #{item.id.toString().slice(-5)}
                  </span>
                </div>
                <h4 className="text-xl font-bold mt-5">
                  {item.nome}
                </h4>
                <p className="text-gray-400 text-sm mt-2 min-h-10">
                  {item.descricao}
                </p>
                <div className="border-t border-white/10 mt-5 pt-5">
                  <span className="text-yellow-500 text-xl font-black">
                    {dinheiro(Number(item.preco))}
                  </span>
                </div>
                <div className="flex gap-2 mt-5">
                  <button
                    onClick={() => editar(item)}
                    className="flex-1 bg-[#292929] hover:bg-[#383838] py-3 rounded-lg text-sm font-bold"
                  >
                    EDITAR
                  </button>
                  <button
                    onClick={() => excluir(item.id)}
                    className="flex-1 bg-red-950/40 text-red-400 hover:bg-red-950 py-3 rounded-lg text-sm font-bold"
                  >
                    EXCLUIR
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* CATÁLOGO VAZIO */}
        {!carregando && filtrados.length === 0 && (
          <div className="bg-[#181818] border border-white/10 rounded-2xl p-12 text-center">
            <p className="text-2xl mb-3">✂️</p>
            <h3 className="font-bold text-lg">
              Nenhum item encontrado
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Adicione um item ou escolha outra categoria.
            </p>
          </div>
        )}

        {/* RODAPÉ */}
        <footer className="border-t border-white/10 mt-14 pt-7 text-center text-gray-600 text-xs">
          ZOLT BARBEARIA · PAINEL ADMINISTRATIVO · 2026
        </footer>
      </div>
    </main>
  );
}