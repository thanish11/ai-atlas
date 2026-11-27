# AI Atlas

An interactive map of 225 AI and machine-learning topics, each linked to the topics you need to learn first. For every topic you get the equations (loss, gradient, update rule), practical notes, and the landmark papers and books.

**Live site:** https://thanish11.github.io/ai-atlas/

## What is inside

- 15 domains: math foundations, loss functions, optimisers and gradient-descent variants, classical ML, classical AI and reasoning, deep learning, LLM architecture, training and alignment, inference and serving, retrieval and RAG, agents, generative and multimodal models, reinforcement learning, MLOps, research methods
- 354 prerequisite links, with the full learning chain for any topic
- Learning paths: AI Engineer, AI Researcher, Classical ML (GATE DA), Optimisation deep dive
- Progress tracking (stored in your browser only)
- Library of 174 papers and 32 books, linked to topics
- YouTube searches on the best channels for every topic, plus 56 courses, practice sites (Deep-ML, Kaggle, GPU Puzzles...), code repos and readings
- Optimiser cheat sheet and an interactive race of 11 gradient-descent variants
- Activation functions with derivatives, and a backprop walkthrough

Link to a topic directly with its id, e.g. `https://thanish11.github.io/ai-atlas/#dpo`.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page, styles and app logic |
| `data-core.js` | Domains, math, losses, optimisers, classical ML |
| `data-dl.js` | Deep learning, LLM architecture, training, inference |
| `data-apps.js` | RAG, agents, generative models, RL, MLOps, research, learning paths |
| `data-more.js` | Extra optimisers, losses, classical ML and classical AI topics |
| `data-lib.js` | Papers and books |
| `data-learn.js` | YouTube channels per topic, courses, practice sites, code and reading |

No build step. Open `index.html` locally or serve the folder with any static host.
