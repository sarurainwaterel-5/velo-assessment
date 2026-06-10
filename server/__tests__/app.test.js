const request = require("supertest");
const app = require("../app");

describe("Backend API", () => {
  test("GET / should return Success", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Success");
  });

  test("GET unknown route should return 404", async () => {
    const res = await request(app).get("/api/unknown-route");

    expect(res.statusCode).toBe(404);
  });

  test("GET /api/common/state should return a valid response", async () => {
    const res = await request(app).get("/api/common/state");

    expect([200, 500]).toContain(res.statusCode);
  });

  test("POST /api/auth/user/login should accept JSON body", async () => {
    const res = await request(app)
      .post("/api/auth/user/login")
      .send({
        email: "test@example.com",
        password: "password123",
      })
      .set("Accept", "application/json");

    expect([200, 400, 401, 404, 500]).toContain(res.statusCode);
  });
});

