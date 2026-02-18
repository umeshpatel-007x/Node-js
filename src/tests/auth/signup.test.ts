import request from "supertest";
import app from "../../../src/app";
import { AppDataSource } from "../../config/data-source";
import { User } from "../../../src/entities/User";

describe("Signup API - Integration Test", () => {
  // Initialize DB before running tests
  beforeAll(async () => {
    await AppDataSource.initialize();
  });

  // Clean up users table before each test
  beforeEach(async () => {
    const userRepo = AppDataSource.getRepository(User);
    await userRepo.clear();
  });

  // Close DB after all tests
  afterAll(async () => {
    await AppDataSource.destroy();
  });

  describe("POST /api/v1/sign-up", () => {
    it("should create a new user successfully", async () => {
      const response = await request(app).post("/api/v1/sign-up").send({
        email: "test@example.com",
        name: "Test User",
        password: "123456"
      });

      expect(response.status).toBe(201);
      expect(response.body.message).toBe("User created successfully");
    });

    it("should not allow duplicate email", async () => {
      await request(app).post("/api/v1/sign-up").send({
        email: "testUser123@test.com",
        name: "User One",
        password: "123456"
      });

      const response = await request(app).post("/api/v1/sign-up").send({
        email: "testUser123@test.com",
        name: "User Two",
        password: "123456"
      });

      expect(response.status).toBe(500);
      expect(response.body.message).toBeDefined();
    });

    it("should fail if password is missing", async () => {
      const response = await request(app).post("/api/v1/sign-up").send({
        email: "testUser123@test.com",
        name: "test user"
      });

      expect(response.status).toBe(400);
    });
  });
});
