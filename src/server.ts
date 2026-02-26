import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

//Lista de cursos (banco simulado)
const cursos = [
  { id: 1, nome: 'Curso de JavaScript', descricao: 'Aprenda JavaScript do básico ao avançado.' },
  { id: 2, nome: 'Curso de Python', descricao: 'Aprenda Python para desenvolvimento web e ciência de dados.' },
  { id: 3, nome: 'Curso de Java', descricao: 'Aprenda Java para desenvolvimento de aplicativos Android e backend.' }
];

//GET /cursos - Retorna a lista de cursos
app.get('/cursos', (req: Request, res: Response) => {
  res.status(200).json(cursos);
});

//Interface TypeScript para o corpo da requisição de criação de curso
interface Matricula {
  nome: string;
  email: string;
  cursoId: number;
}

//POST /matriculas - Recebe os dados de matrícula e retorna uma confirmação
app.post('/matriculas', (req: Request, res: Response) => {
  const { nome, email, cursoId } = req.body as Matricula;

  if (!nome || !email || !cursoId) {
    return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios.' });
  };

  res.status(201).json({
    mensagem: `Matrícula realizada com sucesso!`,
    dados: { nome, email, cursoId }
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});