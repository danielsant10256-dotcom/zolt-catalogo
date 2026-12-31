"use client";

import { useState } from "react";

const cortes = [
{
nome: "Degradê",
imagem: "/cortes/degrade.png",
descricao: "Um visual moderno e versátil.",
},
{
nome: "Social",
imagem: "/cortes/social.png",
descricao: "Elegância para qualquer ocasião.",
},
{
nome: "Americano",
imagem: "/cortes/americano.jpeg",
descricao: "Estilo marcante e personalidade.",
},
{
nome: "Freestyle",
imagem: "/cortes/freestyle.jpeg",
descricao: "Para quem gosta de autenticidade.",
},
];

export default function Home() {
const [corteSelecionado, setCorteSelecionado] =
useState<(typeof cortes)[number] | null>(null);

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
Ver cortes
</a>
</header>



<section className="relative min-h-[650px] flex items-center justify-center">

  <img
  src="/cortes/fundo-barbearia.jpeg"
  alt="Barbearia Zolt"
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

    <a href="#cortes"
      className="bg-yellow-500 text-black px-8 py-4 rounded-full font-bold">
      EXPLORAR CORTES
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

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
{cortes.map((corte) => (
<button
key={corte.nome}
onClick={() => setCorteSelecionado(corte)}
className="text-left bg-[#1b1b1b] rounded-xl overflow-hidden border border-white/10 hover:border-yellow-500 transition"
>
<img
src={corte.imagem}
alt={corte.nome}
className="w-full h-64 object-cover"
/>

<div className="p-5">
<h3 className="text-xl font-bold mb-2">
{corte.nome}
</h3>

<p className="text-gray-400 text-sm">
{corte.descricao}
</p>

<p className="text-yellow-500 text-sm mt-4 font-bold">
VER DETALHES →
</p>
</div>
</button>
))}
</div>
</section>

{/* JANELA DO CORTE SELECIONADO */}
{corteSelecionado && (
<div
className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
onClick={() => setCorteSelecionado(null)}
>
<div
className="bg-[#1b1b1b] rounded-2xl overflow-hidden max-w-lg w-full relative"
onClick={(e) => e.stopPropagation()}
>
<button
onClick={() => setCorteSelecionado(null)}
className="absolute top-3 right-3 bg-black/70 rounded-full w-10 h-10 text-white text-xl"
>
×
</button>

<img
src={corteSelecionado.imagem}
alt={corteSelecionado.nome}
className="w-full h-80 object-cover"
/>

<div className="p-6">
<h2 className="text-3xl font-bold mb-3">
{corteSelecionado.nome}
</h2>

<p className="text-gray-400 mb-6">
{corteSelecionado.descricao}
</p>

<a
href={`https://wa.me/5534991966434?text=${encodeURIComponent(
`olá! gostaria de agendar um horario ${corteSelecionado.nome}.`
)}`}
target="_blank"
rel="noopener noreferrer"
className="block text-center bg-yellow-500 text-black py-4 rounded-lg font-bold"
>
QUERO ESSE CORTE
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
