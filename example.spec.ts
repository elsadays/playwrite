import { test, expect } from '@playwright/test';


test('Success test', async function({ page }) {
  expect(12).toBe(12);
});

// Error test
test("My second test", async function({ page }){
  expect(100).toBe(101);
});

// Skip test
test.skip("My third test", async function({ page }){
  expect(100).toBe(100);
});

// Error test (only show this test)
test.only("My fourth test", async function({ page }){
  expect("hello bro").toContain("hello2");
});

// Success test
test("My fifth test", async function({ page }){
  expect(false).toBeFalsy();
});

test("My sixth test", async function({ page }){
  expect("hello bro".includes("hello")).toBeTruthy();
});