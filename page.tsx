
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Item = {
  id: number;
  nome: string;
  descricao: string | null;
  preco: number;
  categoria: string;
  imagem?: string | null;
};

const imagens: Record<string, string> = {
  "degradê": "/cortes/degrade.png",
  "social": "/cortes/social.png",
  "americano": "/cortes/americano.jpeg",
  "freestyle": "/cortes/freestyle.jpeg",
};

export default function Home() {
  const [itens, setItens] = useState<Item[]>([]);
  const [selecionado, setSelecionado] = useState<Item | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarItens() {
      const { data, error } = await supabase
        .from("servicos")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Erro ao carregar catálogo:", error.message);
      } else {
        setItens(data || []);
      }

      setCarregando(false);
    }

    carregarItens();
  }, []);

  function imagemDoItem(item: Item) {
    return (
      item.imagem ||
      imagens[item.nome.toLowerCase()] ||
      "/cortes/degrade.png"
    );
  }

  return (
    <main className="min-h-screen bg-[#101010] text-white">

      {/* CABEÇALHO */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-widest">
          ZOLT<span className="text-yellow-500">.</span>
        </h1>

        <a
          href="#cortes"
          className="bg-yellow-500 text-black px-5 py-2 rounded-full font-bold"
        >
          Ver catálogo
        </a>
      </header>

      {/* DESTAQUE */}
      <section className="relative min-h-[650px] flex items-center justify-center">

        <img
          src="/cortes/fundo-barbearia.jpeg"
          alt="Barbearia ZOLT"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-6 text-white">
          <p className="text-yellow-500 tracking-widest mb-4">
            BARBEARIA ZOLT
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            SEU ESTILO.
            <br />
            SUA IDENTIDADE.
          </h2>

          <p className="text-gray-300 mb-8">
            Encontre o corte ideal para você.
          </p>

          <a
            href="#cortes"
            className="bg-yellow-500 text-black px-8 py-4 rounded-full font-bold"
          >
            EXPLORAR CATÁLOGO
          </a>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section
        id="cortes"
        className="px-6 py-12 max-w-6xl mx-auto"
      >
        <p className="text-yellow-500 mb-3 tracking-widest">
          NOSSO CATÁLOGO
        </p>

        <h2 className="text-3xl font-bold mb-8">
          Escolha seu estilo
        </h2>

        {carregando ? (
          <p className="text-gray-400">Carregando catálogo...</p>
        ) : itens.length === 0 ? (
          <p className="text-gray-400">
            Nenhum item cadastrado ainda.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {itens.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelecionado(item)}
                className="text-left bg-[#1b1b1b] rounded-xl overflow-hidden border border-white/10 hover:border-yellow-500 transition"
              >
                <img
                  src={imagemDoItem(item)}
                  alt={item.nome}
                  className="w-full h-64 object-cover"
                />

                <div className="p-5">
                  <p className="text-yellow-500 text-xs mb-2">
                    {item.categoria}
                  </p>

                  <h3 className="text-xl font-bold mb-2">
                    {item.nome}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {item.descricao}
                  </p>

                  <p className="text-yellow-500 font-bold mt-3">
                    R$ {Number(item.preco).toFixed(2).replace(".", ",")}
                  </p>

                  <p className="text-yellow-500 text-sm mt-4 font-bold">
                    VER DETALHES →
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* DETALHES */}
      {selecionado && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelecionado(null)}
        >
          <div
            className="bg-[#1b1b1b] rounded-2xl overflow-hidden max-w-lg w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelecionado(null)}
              className="absolute top-3 right-3 bg-black/70 rounded-full w-10 h-10 text-white text-xl"
            >
              ×
            </button>

            <img
              src={imagemDoItem(selecionado)}
              alt={selecionado.nome}
              className="w-full h-80 object-cover"
            />

            <div className="p-6">
              <p className="text-yellow-500 mb-2">
                {selecionado.categoria}
              </p>

              <h2 className="text-3xl font-bold mb-3">
                {selecionado.nome}
              </h2>

              <p className="text-gray-400 mb-4">
                {selecionado.descricao}
              </p>

              <p className="text-yellow-500 text-xl font-bold mb-6">
                R$ {Number(selecionado.preco).toFixed(2).replace(".", ",")}
              </p>

              <a
                href={`https://wa.me/5534991966434?text=${encodeURIComponent(
                  `Olá! Gostaria de saber mais sobre ${selecionado.nome}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-yellow-500 text-black py-4 rounded-lg font-bold"
              >
                QUERO ESSE SERVIÇO
              </a>
            </div>
          </div>
        </div>
      )}

      {/* RODAPÉ */}
      <footer className="text-center py-10 border-t border-white/10 text-gray-500">
        © 2026 Zolt Barbearia. Todos os direitos reservados.
      </footer>

    </main>
  );
}
