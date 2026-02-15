import { test, expect } from "../test-with-allure.js";
import { GoRestClient, skipIfGoRestBlocked } from "../../api/GoRestClient.js";

test("GET /todos returns a list of todos", async ({ request }) => {
  const client = new GoRestClient(request);
  const res = await client.getTodos();
  skipIfGoRestBlocked(res);

  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(Array.isArray(body)).toBeTruthy();

  if (body.length > 0) {
    expect(body[0]).toHaveProperty("id");
    expect(body[0]).toHaveProperty("user_id");
    expect(body[0]).toHaveProperty("title");
    expect(body[0]).toHaveProperty("status");
    expect(body[0]).toHaveProperty("due_on");
  }
});
