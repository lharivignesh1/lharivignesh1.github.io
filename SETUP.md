# Portfolio Setup Guide (AI Chatbot & Real Contact Form)

This portfolio builds and runs with **zero environment variables required**. When no API keys are configured, the AI Assistant automatically runs in **Offline mode** using Hari's portfolio data, and the Contact Form offers a direct email fallback.

---

## 1. AI Chatbot Setup (`/api/chat`)

The chatbot supports automatic multi-provider failover (`XAI_API_KEY` → `GEMINI_API_KEY` → `GROQ_API_KEY` → `OPENROUTER_API_KEY`).

### Recommended Free Providers
1. **Google Gemini (Free Tier)**:
   - Visit [Google AI Studio](https://aistudio.google.com/apikey) and create an API key.
   - Set `GEMINI_API_KEY` in Vercel.
2. **Groq (Free Tier, ultra-fast)**:
   - Visit [Groq Console](https://console.groq.com/keys) and create an API key.
   - Set `GROQ_API_KEY` in Vercel.

### Add to Vercel
1. Open your project in the **Vercel Dashboard** → **Settings** → **Environment Variables**.
2. Add `GEMINI_API_KEY` and/or `GROQ_API_KEY` (select **Production**, **Preview**, and **Development**).
3. Trigger a **Redeploy** from the **Deployments** tab.

### Verify Chatbot Health
```bash
curl -s https://www.lharivignesh1.cv/api/chat/health
curl -s -X POST https://www.lharivignesh1.cv/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Why should we hire Hari?"}'
```

---

## 2. Contact Form Email Setup (`/api/contact`)

The contact form delivers emails to `lharivignesh1@gmail.com` with automatic failover across three providers:

1. **Resend (Recommended)**:
   - Create a free account at [resend.com](https://resend.com) and copy your API key.
   - Set `RESEND_API_KEY` (and optionally `CONTACT_FROM` and `CONTACT_TO=lharivignesh1@gmail.com`) in Vercel Environment Variables.
2. **Gmail SMTP (Nodemailer)**:
   - Enable 2-Step Verification on your Google Account and generate a 16-character **App Password**.
   - Set `GMAIL_USER=lharivignesh1@gmail.com` and `GMAIL_APP_PASSWORD` in Vercel.
3. **Web3Forms**:
   - Generate an access key at [web3forms.com](https://web3forms.com) for `lharivignesh1@gmail.com`.
   - Set `WEB3FORMS_ACCESS_KEY` in Vercel.

### Verify Contact Health
```bash
curl -s https://www.lharivignesh1.cv/api/contact/health
```
