import { test, expect } from "../test-with-allure.js";
import { GoRestClient, skipIfGoRestBlocked } from "../../api/GoRestClient.js";

test("GET /users returns a list of users", async ({ request }) => {
  const client = new GoRestClient(request);
  const res = await client.getUsers();
  skipIfGoRestBlocked(res);

  expect(res.ok()).toBeTruthy();
  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(Array.isArray(body)).toBeTruthy();

  if (body.length > 0) {
    expect(body[0]).toHaveProperty("id");
    expect(body[0]).toHaveProperty("name");
    expect(body[0]).toHaveProperty("email");
    expect(body[0]).toHaveProperty("gender");
    expect(body[0]).toHaveProperty("status");
  }
});
