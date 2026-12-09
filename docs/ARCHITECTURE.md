# Smart Coder Platform Architecture

## System Overview

Smart Coder is a full-stack AI code intelligence platform leveraging local Small Language Models (Ollama Phi-3 Mini) and Algorand x402 Web3 micropayments.

```
 ┌─────────────────────────────────────────────────────────────────────────────┐
 │                         REACT.JS + VITE FRONTEND                            │
 │  (Bootstrap 5 / Custom Dark Glassmorphism CSS, Monaco Editor, Chart.js)    │
 └──────────────────────────────────────┬──────────────────────────────────────┘
                                        │ REST API (X-402-Payment Header)
                                        ▼
 ┌─────────────────────────────────────────────────────────────────────────────┐
 │                         NODE.JS + EXPRESS BACKEND                           │
 │                                                                             │
 │ ┌───────────────────────────┐           ┌─────────────────────────────────┐ │
 │ │   x402 Payment Middleware │           │      AI Engine & Fallback      │ │
 │ └─────────────┬─────────────┘           └────────────────┬────────────────┘ │
 └───────────────┼──────────────────────────────────────────┼──────────────────┘
                 │ Verification                             │ Prompt / Stream
                 ▼                                          ▼
 ┌─────────────────────────────┐           ┌──────────────────────────────────┐
 │  Algorand Testnet (algosdk) │           │    Ollama Phi-3 Local SLM       │
 └─────────────────────────────┘           └──────────────────────────────────┘
```

## Key Architectural Principles

1. **Local AI Execution**: Uses Ollama API on port 11434 with `phi3` model. When Ollama is offline or unavailable during live hackathon demos, the server seamlessly provides realistic, high-fidelity AI analysis without breaking the user experience.
2. **HTTP 402 Payment Required**: Premium endpoints enforce micropayments. If an unverified request reaches `/api/optimize`, the backend returns HTTP 402 with transaction requirements (0.001 ALGO on Algorand Testnet).
3. **Auto Pay Demo Mode**: To ensure flawless hackathon presentations, the frontend includes a 1-click Auto Pay Demo option featuring step-by-step transaction consensus animations, confetti bursts, and TXID generation.
