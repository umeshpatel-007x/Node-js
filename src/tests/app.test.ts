import request from "supertest";
import app from "../app";

describe("App Routes", () => {
  it("should return 200 for root route", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "Node js app running"
    });
  });
});
