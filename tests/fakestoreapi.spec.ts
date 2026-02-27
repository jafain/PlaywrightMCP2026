import { test, expect } from '@playwright/test';
import Ajv from 'ajv';

test('GET /products/1 returns valid product data', async ({ request }) => {
  const url = 'https://fakestoreapi.com/products/1';

  // Send GET request
  const response = await request.get(url);

  // Verify status code
  expect(response.status()).toBe(200);

  // Parse response body
  const body = await response.json();

  // Validate required keys
  for (const key of ['id', 'title', 'price', 'category', 'description']) {
    expect(body).toHaveProperty(key);
  }

  // Optionally validate data types using Ajv
  const schema = {
    type: 'object',
    properties: {
      id: { type: 'number' },
      title: { type: 'string' },
      price: { type: 'number' },
      category: { type: 'string' },
      description: { type: 'string' },
    },
    required: ['id', 'title', 'price', 'category', 'description'],
  };
  const ajv = new Ajv();
  const validate = ajv.compile(schema);
  expect(validate(body)).toBeTruthy();

  // Log product title and price
  console.log(`Product title: ${body.title}`);
  console.log(`Product price: ${body.price}`);
});