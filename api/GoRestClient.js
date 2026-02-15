/**
 * API client for GoREST (https://gorest.co.in/public/v2).
 * POM-style: encapsulates base URL and endpoints so tests focus on assertions.
 */
import { test } from "@playwright/test";

const BASE_URL = "https://gorest.co.in/public/v2";

const DEFAULT_HEADERS = {
  Accept: "application/json",
  "User-Agent": "Mozilla/5.0 (GitHubActions; Playwright API tests)",
};

function requestHeaders() {
  const token = process.env.GOREST_ACCESS_TOKEN?.trim();
  return {
    ...DEFAULT_HEADERS,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/**
 * In CI, if GoREST blocked/throttled the CI runner (403/429). Skipping to avoid external flakiness; run locally to validate.
 * Call this right after getting the response, before assertions.
 * @param {import('@playwright/test').APIResponse} res
 */
export function skipIfGoRestBlocked(res) {
  if (!process.env.CI) return;
  const status = res.status();
  if (status === 403 || status === 429) {
    test.skip(
      true,
      `GoREST blocked/throttled GitHub Actions runner (status ${status}). Skipping to avoid flaky CI.`,
    );
  }
}

export class GoRestClient {
  /**
   * @param {import('@playwright/test').APIRequestContext} request - Playwright request fixture
   */
  constructor(request) {
    this.request = request;
  }

  async getUsers() {
    return this.request.get(`${BASE_URL}/users`, {
      headers: requestHeaders(),
    });
  }

  async getPosts() {
    return this.request.get(`${BASE_URL}/posts`, {
      headers: requestHeaders(),
    });
  }

  async getUserPosts(userId) {
    return this.request.get(`${BASE_URL}/users/${userId}/posts`, {
      headers: requestHeaders(),
    });
  }

  async getTodos() {
    return this.request.get(`${BASE_URL}/todos`, {
      headers: requestHeaders(),
    });
  }

  /** Raw GET by path (e.g. '/users/0') for negative tests. */
  async get(path) {
    const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;
    return this.request.get(url, { headers: requestHeaders() });
  }
}
