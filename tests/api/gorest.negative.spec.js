import { test, expect } from "../test-with-allure.js";
import { GoRestClient, skipIfGoRestBlocked } from "../../api/GoRestClient.js";

test("GET /users with invalid id returns 404", async ({ request }) => {
  const client = new GoRestClient(request);
  const res = await client.get("/users/0");
  skipIfGoRestBlocked(res);

  expect(res.status()).toBe(404);

  const body = await res.json();
  expect(body).toHaveProperty("message");
  expect(body.message).toMatch(/not found|resource/i);
});

test("GET non-existent resource returns 404", async ({ request }) => {
  const client = new GoRestClient(request);
  const res = await client.get("/nonexistent");
  skipIfGoRestBlocked(res);

  expect(res.status()).toBe(404);
});

test("GET /users/{id}/posts with non-existent user id returns 200 with empty array", async ({
  request,
}) => {
  const client = new GoRestClient(request);
  const res = await client.getUserPosts(999999999);
  skipIfGoRestBlocked(res);

  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(Array.isArray(body)).toBe(true);
  expect(body).toHaveLength(0);
});
