import React, { useState, useEffect } from 'react';
import ListaDeFilmes from './components/ListaDeFilmes';
import FormularioFilme from './components/FormularioFilme';
import './index.css';

function App() {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const buscarFilmes = async () => {
    setCarregando(true);
    setErro('');
    try {
      const resposta = await fetch('http://localhost:3001/filmes');
      
      if (!resposta.ok) {
        throw new Error(`Erro HTTP: ${resposta.status}`);
      }
      
      const dados = await resposta.json();
      setFilmes(dados);
    } catch (erro) {
      const mensagemErro = 'Erro ao conectar com a API. Verifique se o servidor está rodando.';
      setErro(mensagemErro);
    } finally {
      setCarregando(false);
    }
  };

  const adicionarFilme = async (novoFilme) => {
    setErro('');
    try {
      const resposta = await fetch('http://localhost:3001/filmes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(novoFilme),
      });

      if (!resposta.ok) {
        throw new Error(`Erro ao adicionar: ${resposta.status}`);
      }


      await buscarFilmes();
      
    } catch (erro) {
      const mensagemErro = 'Erro ao adicionar filme. Verifique o servidor.';
      setErro(mensagemErro);
    }
  };

  const removerFilme = async (id) => {
    setErro('');
    try {
      const resposta = await fetch(`http://localhost:3001/filmes/${id}`, {
        method: 'DELETE',
      });

      if (!resposta.ok) {
        throw new Error(`Erro ao remover: ${resposta.status}`);
      }


      await buscarFilmes();
      
    } catch (erro) {
      const mensagemErro = 'Erro ao remover filme.';
      setErro(mensagemErro);
    }
  };

  const adicionarFilmeExemplo = async () => {
    const filmesExemplo = [
      { titulo: 'Avatar', ano: 2009, genero: 'Ficção Científica, Aventura' },
      { titulo: 'Vingadores: Ultimato', ano: 2019, genero: 'Ação, Aventura' },
      { titulo: 'Titanic', ano: 1997, genero: 'Romance, Drama' },
      { titulo: 'O Rei Leão', ano: 1994, genero: 'Animação, Aventura' },
      { titulo: 'Jurassic Park', ano: 1993, genero: 'Aventura, Ficção Científica' }
    ];

 
    const filmeAleatorio = filmesExemplo[Math.floor(Math.random() * filmesExemplo.length)];
    await adicionarFilme(filmeAleatorio);
  };

  useEffect(() => {
    buscarFilmes();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        🎬 Meu Catálogo de Filmes ({filmes.length})
      </h1>
      
      
      {erro && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 max-w-2xl mx-auto">
          <strong>Erro:</strong> {erro}
        </div>
      )}
      
      <div className="text-center mb-8 space-x-4">
        <button 
          onClick={adicionarFilmeExemplo}
          disabled={carregando}
          className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-400"
        >
          🎲 Adicionar Filme Exemplo
        </button>
        
        <button 
          onClick={buscarFilmes}
          disabled={carregando}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
        >
          🔄 Atualizar Lista
        </button>
      </div>
  
      <FormularioFilme onAdicionarFilme={adicionarFilme} />

      {carregando && (
        <div className="text-center mb-4">
          <p className="text-blue-600">⏳ Carregando filmes...</p>
        </div>
      )}

      <ListaDeFilmes filmes={filmes} onRemoverFilme={removerFilme} />
    </div>
  );
}

export default App;