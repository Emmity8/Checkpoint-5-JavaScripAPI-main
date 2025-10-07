import React from 'react';

function ListaDeFilmes({ filmes, onRemoverFilme }) {
  if (filmes.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">📽️ Lista de Filmes</h2>
          <p className="text-gray-500 text-lg">Nenhum filme cadastrado ainda.</p>
          <p className="text-sm text-gray-400 mt-2">
            Use os botões acima para adicionar filmes!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6">📽️ Lista de Filmes</h2>
      
      <div className="space-y-4">
        {filmes.map((filme) => (
          <div key={filme.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-blue-600 mb-2">{filme.titulo}</h3>
                <div className="space-y-1">
                  <p className="text-gray-700">
                    <span className="font-semibold">🎬 Ano:</span> {filme.ano}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold">🎭 Gênero:</span> {filme.genero}
                  </p>
                  <p className="text-sm text-gray-500">
                    <span className="font-semibold">🆔 ID:</span> {filme.id}
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => onRemoverFilme(filme.id)}
                className="ml-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center"
                title="Remover filme"
              >
                🗑️ Remover
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center text-gray-500">
        Total de filmes: <span className="font-bold">{filmes.length}</span>
      </div>
    </div>
  );
}

export default ListaDeFilmes;