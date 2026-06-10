const { TextEncoder, TextDecoder } = require("util");

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

const request = require("supertest");
const app = require("../../server/app");

describe("Backend API", () => {
  test("GET / returns Success", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Success");
  });

  test("unknown API route returns 404", async () => {
    const res = await request(app).get("/api/unknown-route");

    expect(res.statusCode).toBe(404);
  });

  test("POST unknown route returns 404 without crashing", async () => {
    const res = await request(app)
      .post("/api/unknown-route")
      .send({
        email: "test@example.com",
        password: "password123",
      })
      .set("Accept", "application/json");

    expect(res.statusCode).toBe(404);
  });
});
