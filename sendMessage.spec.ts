import { test, expect } from "@playwright/test";
import { WhatsAppApi } from "../api/whatsappApi";

test("Send WhatsApp Message", async ({ request }) => {
  const api = new WhatsAppApi(request);

  const response = await api.sendTextMessage(
    "917904532349",
    "Hello Automation",
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.messages[0].id).toBeTruthy();
});
