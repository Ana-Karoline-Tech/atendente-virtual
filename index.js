// Minha Primeira API - Versão COMPLETA
const express = require('express');
const app = express();
const PORT = 3000;

// Deixa nossa API entender JSON
app.use(express.json());

// Dados de exemplo (nossa "memória")
let usuarios = [
  { id: 1, nome: "João", idade: 20 },
  { id: 2, nome: "Maria", idade: 25 },
  { id: 3, nome: "Pedro", idade: 30 }
];

// ROTA 1: Página inicial
app.get('/', (req, res) => {
  res.json({ 
    mensagem: "Minha API está funcionando! 🎉",
    rotas_disponiveis: [
      "GET /usuarios - Lista todos usuários",
      "GET /usuarios/:id - Busca usuário por ID", 
      "POST /usuarios - Cria novo usuário",
      "DELETE /usuarios/:id - Deleta usuário"
    ]
  });
});

// ROTA 2: Mostrar todos os usuários
app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

// ROTA 3: Buscar usuário por ID
app.get('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);
  
  if (!usuario) {
    return res.status(404).json({ erro: "Usuário não encontrado!" });
  }
  
  res.json(usuario);
});

// ROTA 4: CRIAR novo usuário
app.post('/usuarios', (req, res) => {
  const { nome, idade } = req.body;
  
  if (!nome || !idade) {
    return res.status(400).json({ 
      erro: "Nome e idade são obrigatórios!" 
    });
  }
  
  const novoUsuario = {
    id: usuarios.length + 1,
    nome: nome,
    idade: parseInt(idade)
  };
  
  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

// ROTA 5: DELETAR usuário
app.delete('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuarioIndex = usuarios.findIndex(u => u.id === id);
  
  if (usuarioIndex === -1) {
    return res.status(404).json({ erro: "Usuário não encontrado!" });
  }
  
  const usuarioDeletado = usuarios.splice(usuarioIndex, 1);
  res.json({ 
    mensagem: "Usuário deletado com sucesso!",
    usuario: usuarioDeletado[0]
  });
});

// Iniciar o servidor
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("🚀 API ONLINE rodando na porta: " + port);
});