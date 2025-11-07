import mongoose from "mongoose";
import request from "supertest";
import app from "../src/app.js";
import connectDB from "../src/config/db.js";
import User from "../src/models/User.js";
import News from "../src/models/News.js";

let token; // Para armazenar o JWT do usuário de teste
let testUserId;

beforeAll(async () => {
  // Conecta ao banco de teste
  await connectDB(process.env.MONGO_URI_TEST);

  // Limpa collections
  await User.deleteMany({});
  await News.deleteMany({});

  // Cria usuário de teste com dados válidos
  const userRes = await request(app).post("/api/auth/register").send({
    name: "Usuário Teste",
    email: "teste@news.com",
    password: "123456",
    role: "profissional", // garante que role seja válido
  });

  testUserId = userRes.body._id;

  // Faz login para pegar token válido
  const loginRes = await request(app).post("/api/auth/login").send({
    name: "Usuário Teste",
    email: "teste@news.com",
    password: "123456",
    role: "profissional",
  });

  token = loginRes.body.token;

  console.log("🔑 Token de teste:", token);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close(true);
});

beforeEach(async () => {
  await News.deleteMany({});
});

describe("📰 Testando rotas de notícias com autenticação", () => {
  let createdNewsId;

  test("Deve criar uma notícia (POST /api/news)", async () => {
    const response = await request(app)
      .post("/api/news")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Teste de Notícia",
        content: "Conteúdo da notícia de teste",
        highlightUserId: testUserId,
      })
      .expect(201);

    expect(response.body).toHaveProperty("_id");
    expect(response.body.title).toBe("Teste de Notícia");

    createdNewsId = response.body._id;
  });

  test("Deve listar todas as notícias (GET /api/news)", async () => {
    await News.create({
      title: "Notícia GET",
      content: "Conteúdo GET",
      createdBy: testUserId,
    });

    const response = await request(app)
      .get("/api/news")
      .set("Authorization", `Bearer ${token}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThanOrEqual(1);
  });

  test("Deve atualizar uma notícia (PUT /api/news/:id)", async () => {
    const news = await News.create({
      title: "Notícia Antiga",
      content: "Conteúdo antigo",
      createdBy: testUserId,
    });

    const response = await request(app)
      .put(`/api/news/${news._id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Notícia Atualizada" })
      .expect(200);

    expect(response.body.title).toBe("Notícia Atualizada");
  });

  test("Deve deletar uma notícia (DELETE /api/news/:id)", async () => {
    const news = await News.create({
      title: "Notícia para deletar",
      content: "Conteúdo deletável",
      createdBy: testUserId,
    });

    const response = await request(app)
      .delete(`/api/news/${news._id}`)
      .set("Authorization", `Bearer ${token}`)
      .expect(200);

    expect(response.body.message).toBe("Notícia deletada com sucesso.");
  });
});
