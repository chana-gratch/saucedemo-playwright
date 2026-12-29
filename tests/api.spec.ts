import { expect, test } from '@playwright/test';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

test.describe('JSONPlaceholder API', () => {
  test('GET returns an existing post', async ({ request }) => {
    const response = await request.get(`${POSTS_URL}/1`);

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({
      id: 1,
      userId: 1,
      title: expect.any(String),
      body: expect.any(String),
    });
  });

  test('POST creates a post', async ({ request }) => {
    const newPost = { title: 'Playwright', body: 'API test', userId: 1 };

    const response = await request.post(POSTS_URL, { data: newPost });

    expect(response.status()).toBe(201);
    expect(await response.json()).toMatchObject(newPost);
  });
});
