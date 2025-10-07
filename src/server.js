import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let filmes = [
  { id: 1, titulo: 'O Poderoso Chefão', ano: 1972, genero: 'Crime, Drama' },
  { id: 2, titulo: 'Matrix', ano: 1999, genero: 'Ficção Científica' },
  { id: 3, titulo: 'Interestelar', ano: 2014, genero: 'Ficção Científica' }
];

app.get('/filmes', (req, res) => {
  res.json(filmes);
});

app.post('/filmes', (req, res) => {
  const novoFilme = {
    id: filmes.length + 1,
    titulo: req.body.titulo,
    ano: req.body.ano,
    genero: req.body.genero
  };
  
  filmes.push(novoFilme);
  res.json(novoFilme);
});

app.delete('/filmes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  filmes = filmes.filter(filme => filme.id !== id);
  res.json({ message: 'Filme removido!' });
});

app.listen(PORT, () => {
  console.log(`🎬 Servidor rodando em http://localhost:${PORT}`);
});