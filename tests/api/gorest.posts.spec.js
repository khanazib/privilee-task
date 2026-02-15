import { test, expect } from "../test-with-allure.js";
import { GoRestClient, skipIfGoRestBlocked } from "../../api/GoRestClient.js";

test("GET /posts returns a list of posts", async ({ request }) => {
  const client = new GoRestClient(request);
  const res = await client.getPosts();
  skipIfGoRestBlocked(res);

  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(Array.isArray(body)).toBeTruthy();

  if (body.length > 0) {
    expect(body[0]).toHaveProperty("id");
    expect(body[0]).toHaveProperty("user_id");
    expect(body[0]).toHaveProperty("title");
    expect(body[0]).toHaveProperty("body");
  }
});

test("GET /users/{id}/posts returns posts scoped to the user", async ({
  request,
}) => {
  const userId = 7373665;
  const client = new GoRestClient(request);
  const res = await client.getUserPosts(userId);
  skipIfGoRestBlocked(res);

  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(Array.isArray(body)).toBeTruthy();

  if (body.length > 0) {
    expect(body[0].user_id).toBe(userId);
  }
});
