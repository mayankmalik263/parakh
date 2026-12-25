# CLAUDE.md

## Current state

- **What it is:** Parakh, an AI co-founder for student founders. Four agents plan an idea, plain Python checks the numbers, and a Critic reviews it. `README.md` has the full description.
- **Stack:** FastAPI + LangGraph (root folder) on Render (free plan, `parakh-api-sp70.onrender.com`); Next.js in `parakh-frontend/` on Vercel (`parakh-xyz.vercel.app`); Supabase for login and saved plans.
- **Run it:** `.venv/Scripts/python -m pytest tests`; `uvicorn api:app`; in `parakh-frontend`: `npm run dev`, `npm run build`. Settings: `.env.example`.
- **Model:** BharatCode `qwen4-35b-a3b`. BharatCode removes old models without a warning. When every plan fails, first compare `MODEL` in `agents/llm_router.py` with https://bharatcode.ai/api/model/v1/models (no key needed). `RETIRED_MODELS` there swaps old names, also when Render or a browser still holds one.
- **Sleeping server:** the free server sleeps after 15 minutes and needs about a minute to start. `WakeServer.tsx` wakes it on the first page.
- **Runs live in memory:** a restart of the server loses a plan that is not finished.

## Open items

- **Contradictions in the text of a plan:** code checks only the number fields. Seen on 25 Dec 2026: a weekly tiffin plan at 1,200 rupees in one section and 600 in another; "approaching break-even" at 30 customers when break-even is 6. Not fixed.

## Change log

- **2026-12-25 (quality test):** all 12 ideas on `qwen4-35b-a3b`, in `scripts/eval/results/qwen4-35b`; table in the README. Half the time, twice the tokens, no unfixed math errors.
- **2026-12-25 (plans failed):** BharatCode had replaced `qwen-3.8-27b` in November. New model name and `RETIRED_MODELS`; clear message for a missing model; `/clarify` waits 20 s at most, then sends the fixed questions; the plan page survives missed status checks; the server wakes early and the page says so.
