import React, { useState } from 'react';

function FormularioFilme({ onAdicionarFilme }) {
  const [formData, setFormData] = useState({
    titulo: '',
    ano: '',
    genero: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.titulo && formData.ano && formData.genero) {
      onAdicionarFilme({
        titulo: formData.titulo,
        ano: parseInt(formData.ano),
        genero: formData.genero
      });
      
      
      setFormData({
        titulo: '',
        ano: '',
        genero: ''
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto mb-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">➕ Adicionar Filme Manualmente</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Título do Filme:
          </label>
          <input
            type="text"
            name="titulo"
            value={formData.titulo}
            onChange={handleChange}
            placeholder="Ex: O Poderoso Chefão"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ano de Lançamento:
          </label>
          <input
            type="number"
            name="ano"
            value={formData.ano}
            onChange={handleChange}
            placeholder="Ex: 1994"
            min="1900"
            max="2030"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gênero:
          </label>
          <input
            type="text"
            name="genero"
            value={formData.genero}
            onChange={handleChange}
            placeholder="Ex: Drama, Crime"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded"
        >
          ✅ Adicionar Filme
        </button>
      </form>
    </div>
  );
}

export default FormularioFilme;