# AI Atlas

An interactive map of 302 topics across AI, machine learning, algorithms, system design, cloud and DevOps, and edge AI with electronics, each linked to the topics you need to learn first. For every topic you get the equations (loss, gradient, update rule), practical notes, and the landmark papers and books.

**Live site:** https://thanish11.github.io/ai-atlas/

## What is inside

- 19 domains: math foundations, loss functions, optimisers and gradient-descent variants, classical ML, classical AI and reasoning, data structures and algorithms, deep learning, LLM architecture, training and alignment, inference and serving, retrieval and RAG, agents, generative and multimodal models, reinforcement learning, edge AI and electronics, system design, cloud/DevOps/networking, MLOps, research methods
- 466 prerequisite links, with the full learning chain for any topic
- 8 phased learning paths: AI Engineer, AI Researcher, GATE DA, DSA, System design, Cloud & DevOps, Edge AI & electronics, Optimisation deep dive
- 43 graded projects (beginner to advanced) with steps and linked topics
- Progress tracking (stored in your browser only)
- Library of 202 papers and 58 books, linked to topics
- YouTube searches on the best channels for every topic, plus 100 interactive courses, practice sites (Deep-ML, LeetCode, Wokwi, Killercoda...), courses, code repos and readings
- Optimiser cheat sheet and an interactive race of 11 gradient-descent variants
- Activation functions with derivatives, and a backprop walkthrough

## Learn with an instructor

Want guidance, help with doubts or a partner on a project? See the **Learn with an instructor** section on the site (https://thanish11.github.io/ai-atlas/#mentor) or reach Thanish S on [LinkedIn](https://www.linkedin.com/in/thanish-s-319666191/).

## Daily feed

`.github/workflows/feed.yml` runs `scripts/update_feed.py` every day at 06:47 IST. It pulls Hugging Face trending papers and the newest arXiv papers for each domain into `feed.json`, which the "New this week" section reads. Run it by hand from the Actions tab (Update paper feed → Run workflow).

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
| `data-cs.js` | DSA, system design, cloud/DevOps/networking, edge AI and electronics topics |
| `data-proj.js` | Resources, books and papers for those domains; projects; phased learning paths |

No build step. Open `index.html` locally or serve the folder with any static host.
