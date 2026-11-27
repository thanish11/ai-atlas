/* AI Atlas data, part 3: RAG, agents, generative, RL, MLOps, research, learning paths */
{
const A=window.ATLAS,R=String.raw;
const N=(id,d,n,r,w,t,e,k)=>A.N.push({id,d,n,r:r||[],w:w||'',t:t||'',e:e||[],k:k||''});

/* ---------- retrieval & RAG ---------- */
N('embmodel','rag','Text embedding models',['encdec','emb','l-ce'],'Encoders trained contrastively so a query lands near its relevant passages.','Pick from the MTEB leaderboard for your language; check multilingual scores for Indic text. Normalise vectors and use cosine.',[
['InfoNCE',R`J=-\log\frac{e^{\operatorname{sim}(q,d^+)/\tau}}{\sum_je^{\operatorname{sim}(q,d_j)/\tau}}`],
['Cosine',R`\operatorname{sim}(a,b)=\frac{a^\top b}{\lVert a\rVert\lVert b\rVert}`]],'sentence-transformers, BGE-M3, E5');
N('chunk','rag','Chunking & parsing',['tok'],'Split documents into retrievable pieces while keeping structure and metadata.','Split on headings and paragraphs, not fixed characters. Keep tables whole and store source, page and section with each chunk.',[
['Chunk count',R`n\approx\Big\lceil\frac{N-o}{s-o}\Big\rceil\ \ (N\text{ tokens, size }s,\text{ overlap }o)`]],'Unstructured, Docling, LlamaIndex');
N('bm25','rag','BM25 (sparse retrieval)',['stats'],'Keyword ranking by term frequency and inverse document frequency.','Beats dense retrieval on exact names, codes and rare terms; always worth having in a hybrid.',[
['Score',R`\sum_{q_i}\operatorname{IDF}(q_i)\frac{f(q_i,D)(k_1+1)}{f(q_i,D)+k_1\big(1-b+b\frac{|D|}{\text{avgdl}}\big)}`],
['IDF',R`\ln\Big(\frac{N-n(q_i)+0.5}{n(q_i)+0.5}+1\Big),\ \ k_1\in[1.2,2],\ b=0.75`]],'Elasticsearch, OpenSearch, rank_bm25');
N('ann','rag','Vector search (HNSW, IVF-PQ)',['embmodel'],'Approximate nearest-neighbour indexes that search millions of vectors in milliseconds.','Tune ef_search (HNSW) or nprobe (IVF) against measured recall@k, not defaults.',[
['HNSW',R`\text{greedy search down layered graphs: }\approx O(\log N)`],
['Product quantisation',R`x\to(c_1,\dots,c_m),\ \text{each }c_j\in\{0..255\}\Rightarrow m\text{ bytes per vector}`]],'FAISS, pgvector, Qdrant, Milvus, Azure AI Search');
N('hybrid','rag','Hybrid search & RRF',['bm25','ann'],'Combine keyword and vector results by rank.','RRF needs no score calibration. k = 60 is the usual constant.',[
['Reciprocal rank fusion',R`\operatorname{RRF}(d)=\sum_{r\in\text{rankers}}\frac1{k+\operatorname{rank}_r(d)}`]]);
N('rerank','rag','Cross-encoder reranking',['encdec','hybrid'],'Score each query–passage pair jointly with a transformer.','Retrieve 50–100 cheaply, rerank to the top 5–10. Usually the single biggest RAG quality gain.',[
['Score',R`s(q,d)=f_\theta([\text{CLS}]\,q\,[\text{SEP}]\,d)`]],'bge-reranker, Cohere Rerank');
N('prompt','agent','Prompt engineering',['lm'],'Write instructions, context, examples and output format so the model does the task reliably.','Be explicit about role, task, constraints and format. Version prompts and test them against a fixed eval set.',[
['Structure',R`\text{system}\ +\ \text{context}\ +\ \text{examples}\ +\ \text{task}\ +\ \text{output format}`]],'Anthropic and OpenAI prompting guides');
N('qrw','rag','Query rewriting & HyDE',['prompt','embmodel'],'Use an LLM to expand, decompose or rephrase the query before retrieval.','Helps with vague or multi-part questions and chat follow-ups that depend on history.',[
['HyDE',R`q'=E\big(\operatorname{LLM}(\text{hypothetical answer to }q)\big)`]]);
N('rag','rag','RAG pipeline',['chunk','hybrid','rerank','prompt'],'Retrieve relevant chunks and condition the LLM\'s answer on them.','Most failures are retrieval failures. Measure retrieval recall before touching the prompt; ask for citations.',[
['Generation',R`p(y\mid x)\approx p_{\text{LLM}}\big(y\mid x,\operatorname{top}_k R(x)\big)`],
['Original RAG',R`p(y\mid x)=\sum_zp_\eta(z\mid x)\,p_\theta(y\mid x,z)`]],'LangChain, LlamaIndex, Haystack');
N('rageval','rag','Retrieval & RAG evaluation',['rag','metrics'],'Score retrieval (recall, MRR, nDCG) and generation (faithfulness, relevance).','Build 50–200 real questions with known source chunks first; it makes every later change measurable.',[
['MRR',R`\operatorname{MRR}=\frac1{|Q|}\sum_q\frac1{\operatorname{rank}_q}`],
['nDCG@k',R`\frac{\text{DCG@}k}{\text{IDCG@}k},\quad\text{DCG@}k=\sum_{i=1}^k\frac{2^{rel_i}-1}{\log_2(i+1)}`],
['Faithfulness',R`\frac{\#\text{claims supported by context}}{\#\text{claims}}`]],'Ragas, DeepEval, TruLens');
N('graphrag','rag','GraphRAG & knowledge graphs',['rag','gnn'],'Extract entities and relations into a graph and retrieve over communities or paths.','Helps global questions ("what are the main themes?") that chunk retrieval misses. Extraction is costly.',[
['Pipeline',R`\text{chunks}\to(\text{entity},\text{relation})\to\text{communities (Leiden)}\to\text{summaries}`]],'Microsoft GraphRAG, Neo4j');

/* ---------- agents & LLM apps ---------- */
N('icl','agent','In-context learning',['lm'],'The model picks up a task from examples in the prompt, with no weight updates.','3–5 varied, correctly labelled examples usually beat long instructions for format-heavy tasks.',[
['Few-shot',R`p_\theta\big(y\mid(x_1,y_1),\dots,(x_k,y_k),x\big)`]],'Brown et al. 2020, GPT-3');
N('cot','agent','Chain-of-thought & reasoning',['icl'],'Let the model write intermediate steps before the answer.','Reasoning models do this internally. For others, ask for steps then a clearly marked final answer.',[
['Self-consistency',R`\hat y=\operatorname{mode}\{y^{(1)},\dots,y^{(k)}\},\ y^{(i)}\sim p_\theta(\cdot\mid x)`]],'Wei et al. 2022; Wang et al. 2022');
N('tools','agent','Function / tool calling',['structured','prompt'],'The model emits a structured call, your code runs it, and the result goes back into context.','Write tool descriptions like docs for a new colleague. Validate arguments and return short, informative errors.',[
['Loop',R`\text{LLM}\to\text{call(JSON)}\to\text{execute}\to\text{result}\to\text{LLM}`]]);
N('react','agent','ReAct & agent loops',['tools','cot'],'Alternate reasoning, actions and observations until the task is done.','Cap the steps, log every turn, and give a clear stop condition. Start with the simplest loop that works.',[
['Trace',R`(\text{thought}_t,\ \text{action}_t,\ \text{observation}_t)_{t=1}^T\to\text{answer}`]],'Yao et al. 2022; LangGraph');
N('mcp','agent','Model Context Protocol',['tools'],'An open client–server protocol for exposing tools, resources and prompts to LLM apps.','Wrap an internal API once as an MCP server and reuse it in every MCP-capable client.',[
['Messages',R`\text{JSON-RPC 2.0: }\texttt{tools/list},\ \texttt{tools/call},\ \texttt{resources/read}`]],'modelcontextprotocol.io SDKs');
N('multiagent','agent','Planning & multi-agent',['react'],'Orchestrator–worker, evaluator–optimiser and other multi-step patterns.','Add agents only when one agent with good tools fails; each extra agent adds cost and failure points.',[
['Orchestrator–worker',R`\text{plan}\to\{\text{subtask}_i\}\xrightarrow{\text{parallel}}\{\text{result}_i\}\to\text{synthesise}`]],'Anthropic, Building effective agents');
N('memory','agent','Memory & context engineering',['rag','react'],'Decide what enters the context window: history, summaries, retrieved notes, tool results.','Budget tokens per section. Summarise old turns; retrieve long-term memory instead of stuffing it.',[
['Budget',R`T_{\text{sys}}+T_{\text{history}}+T_{\text{retrieved}}+T_{\text{tools}}+T_{\text{output}}\le T_{\max}`]]);
N('guard','agent','Guardrails & prompt injection',['tools'],'Defend against instructions hidden in documents, web pages and tool output.','Treat retrieved and tool text as data, never as instructions. Least-privilege tools; confirm before irreversible actions.',[
['Rule',R`\text{trusted: system + user}\qquad\text{untrusted: retrieved, tool, web}`]],'OWASP Top 10 for LLM apps');
N('llmeval','agent','LLM evaluation & LLM-as-judge',['metrics','prompt'],'Test sets, rubrics, exact-match checks and model graders for open-ended output.','Calibrate the judge against human labels and swap answer order to cancel position bias.',[
['pass@k (unbiased)',R`\text{pass@}k=1-\frac{\binom{n-c}{k}}{\binom nk}`],
['Judge agreement',R`\kappa=\frac{p_o-p_e}{1-p_e}`]],'Inspect, promptfoo, lm-eval-harness');
N('observ','agent','Tracing & observability',['react'],'Record every prompt, tool call, token count, latency and cost per request.','You cannot debug an agent without traces. Sample real traffic into your eval set.',[
['Per request',R`\text{cost}=\frac{T_{\text{in}}p_{\text{in}}+T_{\text{out}}p_{\text{out}}}{10^6}`]],'Langfuse, LangSmith, OpenTelemetry');

/* ---------- generative & multimodal ---------- */
N('vae','gen','VAE',['ae','l-kl','prob'],'An autoencoder whose latent is a distribution, trained on the evidence lower bound.','The reparameterisation trick is what lets gradients flow through sampling.',[
['ELBO',R`-\text{ELBO}=-\mathbb E_q[\log p_\theta(x\mid z)]+D_{KL}\big(q_\phi(z\mid x)\Vert\mathcal N(0,I)\big)`],
['Gaussian KL',R`D_{KL}=-\tfrac12\sum_j\big(1+\log\sigma_j^2-\mu_j^2-\sigma_j^2\big)`],
['Reparameterise',R`z=\mu+\sigma\odot\epsilon,\ \epsilon\sim\mathcal N(0,I)`]],'Kingma & Welling 2013');
N('gan','gen','GAN',['l-adv','mlp'],'A generator and a discriminator trained against each other.','Unstable: mode collapse and oscillation. Mostly replaced by diffusion, still used for fast super-resolution.',[
['Generator loss',R`\min_{\theta_G}-\mathbb E_z\log D(G(z))\ \ \text{(non-saturating)}`],
['Training',R`k\text{ D-steps per G-step, Adam with }\beta_1=0.5`]],'Goodfellow et al. 2014');
N('diff','gen','Diffusion models',['l-mse','prob','cnn'],'Learn to reverse a gradual noising process.','The predict-the-noise loss is plain MSE. Sampling needs many steps unless you distil it.',[
['Forward',R`q(x_t\mid x_0)=\mathcal N\big(\sqrt{\bar\alpha_t}x_0,(1-\bar\alpha_t)I\big),\ \bar\alpha_t=\prod_{s\le t}(1-\beta_s)`],
['Loss',R`L=\mathbb E_{t,x_0,\epsilon}\lVert\epsilon-\epsilon_\theta(\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon,t)\rVert^2`]],'Ho et al. 2020, DDPM; diffusers');
N('flow','gen','Flow matching',['diff'],'Regress a velocity field that carries noise straight to data.','Straighter paths need fewer sampling steps; used by recent image and video models.',[
['Path',R`x_t=(1-t)x_0+tx_1,\ x_0\sim\mathcal N(0,I),\ x_1\sim p_{\text{data}}`],
['Loss',R`L=\mathbb E\lVert v_\theta(x_t,t)-(x_1-x_0)\rVert^2`]],'Lipman et al. 2022; rectified flow');
N('cfg','gen','Classifier-free guidance',['diff'],'Mix conditional and unconditional predictions to follow the prompt more strongly.','Train with the condition dropped about 10% of the time. Higher w: closer to the prompt, less variety.',[
['Guided noise',R`\tilde\epsilon=\epsilon_\theta(x_t,\varnothing)+w\big(\epsilon_\theta(x_t,c)-\epsilon_\theta(x_t,\varnothing)\big)`]],'Ho & Salimans 2022');
N('ldm','gen','Latent diffusion',['diff','vae'],'Run diffusion in a compressed latent space instead of pixels.','About 48× fewer values per image than pixel space, which is what made Stable Diffusion affordable.',[
['Pipeline',R`z=E(x),\quad z_T\to\dots\to z_0,\quad\hat x=D(z_0)`]],'Rombach et al. 2022');
N('vit','gen','Vision Transformer',['trf','cnn'],'Split an image into patches and feed them to a transformer as tokens.','Needs more data than CNNs, or good pretraining (DINOv2, CLIP).',[
['Patches',R`N=\frac{HW}{P^2},\quad z_0=[x_{\text{cls}};\,x_p^1E;\dots;x_p^NE]+E_{\text{pos}}`]],'Dosovitskiy et al. 2020');
N('clipm','gen','CLIP (image–text)',['vit','embmodel'],'Align image and text encoders with a symmetric contrastive loss.','Zero-shot classification and image search; the vision backbone of many VLMs.',[
['Loss',R`J=\tfrac12\big[\operatorname{CE}(S,I)+\operatorname{CE}(S^\top,I)\big],\ S_{ij}=\frac{\langle f(x_i),g(t_j)\rangle}{\tau}`]],'Radford et al. 2021; OpenCLIP');
N('vlm','gen','Vision-language models',['clipm','lm'],'Feed visual tokens from an image encoder into an LLM.','Good for documents, charts and OCR-free extraction. Check resolution limits on dense pages.',[
['Inputs',R`[\operatorname{proj}(\operatorname{ViT}(x_{\text{img}}));\ \operatorname{Emb}(x_{\text{text}})]\to\text{LLM}`]],'LLaVA, Qwen-VL');
N('asr','gen','Speech recognition (CTC, Whisper)',['trf','rnn'],'Map audio to text with alignment-free losses or encoder–decoder transformers.','Whisper-style models handle many languages; fine-tune for accents, Tamil or domain terms.',[
['CTC',R`p(y\mid x)=\sum_{\pi\in\mathcal B^{-1}(y)}\prod_tp(\pi_t\mid x)`]],'Whisper, wav2vec 2.0');

/* ---------- reinforcement learning ---------- */
N('mdp','rl','MDPs & Bellman equations',['prob'],'States, actions, rewards, transitions and discounting.','Every RL method approximates one of these equations.',[
['Value',R`V^\pi(s)=\mathbb E_\pi\big[r+\gamma V^\pi(s')\big]`],
['Optimality',R`Q^*(s,a)=\mathbb E\big[r+\gamma\max_{a'}Q^*(s',a')\big]`]],'Sutton & Barto');
N('dqn','rl','Q-learning / DQN',['l-td','l-huber','mlp'],'Learn action values with a temporal-difference target.','Off-policy. Replay buffer and target network stabilise it; Double DQN reduces overestimation.',[
['Tabular',R`Q\leftarrow Q+\alpha\big[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\big]`],
['Deep loss',R`L=\big(r+\gamma\max_{a'}Q(s',a';\theta^-)-Q(s,a;\theta)\big)^2`]],'Mnih et al. 2015');
N('pgm','rl','Policy gradient (REINFORCE)',['l-pg'],'Directly increase the log-probability of actions that led to high return.','High variance; subtract a baseline. Gradient ascent on J.',[
['Gradient',R`\nabla_\theta J=\mathbb E\big[\nabla_\theta\log\pi_\theta(a_t\mid s_t)(G_t-b)\big]`]],'Williams 1992');
N('ac','rl','Actor-critic & GAE',['pgm'],'A learned value function (critic) supplies the advantage for the policy (actor).','GAE with λ ≈ 0.95 trades bias against variance.',[
['TD error',R`\delta_t=r_t+\gamma V(s_{t+1})-V(s_t)`],
['GAE',R`\hat A_t=\sum_{l\ge0}(\gamma\lambda)^l\delta_{t+l}`]],'Schulman et al. 2015');
N('ppo','rl','PPO',['ac'],'Policy gradient with a clipped probability ratio so each update stays small.','ε ≈ 0.2. The workhorse of RLHF and many robotics and game results.',[
['Clipped objective',R`L^{\text{CLIP}}=\mathbb E\big[\min\big(\rho_t\hat A_t,\operatorname{clip}(\rho_t,1-\epsilon,1+\epsilon)\hat A_t\big)\big],\ \rho_t=\frac{\pi_\theta(a_t\mid s_t)}{\pi_{\text{old}}(a_t\mid s_t)}`]],'Schulman et al. 2017');

/* ---------- MLOps & production ---------- */
N('track','ops','Experiment tracking',['cv'],'Log config, code version, data version, seed and metrics for every run.','If you cannot reproduce a number, it does not count. Tag the run that shipped.',[],'MLflow, Weights & Biases, DVC');
N('serving','ops','Model serving APIs',['latency'],'Expose models behind an API with batching, streaming, timeouts and auth.','Async FastAPI for orchestration, a dedicated engine (vLLM, Triton) for the model. Stream tokens over SSE.',[
['Little\'s law',R`\text{concurrency}=\text{throughput}\times\text{latency}`]],'FastAPI, vLLM, Triton, Azure ML');
N('gpumem','ops','GPU memory math',['mixed','kvcache','dist'],'Estimate memory before choosing a GPU or a fine-tuning method.','Add KV cache and activations on top of weights; leave 10–20% headroom.',[
['Inference weights',R`\text{bytes}=\text{params}\times\text{bytes/param}\ \ (7\text{B}\times2=14\text{ GB in bf16})`],
['Full fine-tune (Adam)',R`\approx16\text{ bytes/param}\ \Rightarrow\ 7\text{B}\approx112\text{ GB}`]]);
N('monitor','ops','Monitoring & drift',['stats'],'Watch input distributions, output quality and business metrics after launch.','Rule of thumb for PSI: below 0.1 stable, 0.1–0.25 moderate shift, above 0.25 investigate.',[
['PSI',R`\operatorname{PSI}=\sum_i(a_i-e_i)\ln\frac{a_i}{e_i}`]],'Evidently, Arize');
N('abtest','ops','A/B testing',['stats'],'Randomised online comparison of two variants.','Fix the sample size and metric before starting; do not stop early when it looks significant.',[
['Two-proportion z',R`z=\frac{\hat p_1-\hat p_2}{\sqrt{\hat p(1-\hat p)(\frac1{n_1}+\frac1{n_2})}}`],
['Sample size per arm',R`n\approx\frac{16\sigma^2}{\Delta^2}\ \ (\alpha=0.05,\ \text{power }0.8)`]]);
N('cicd','ops','CI/CD with eval gates',['llmeval','track'],'Run regression evals automatically on every prompt, model or code change.','Block the merge when a key eval drops beyond its noise band.',[],'GitHub Actions, promptfoo');
N('cost','ops','Cost & latency budgeting',['latency','observ'],'Plan tokens, caching and model routing to hit a price and latency target.','Route easy requests to small models, cache repeated prefixes, cap output length.',[
['Monthly cost',R`\text{requests}\times\frac{T_{\text{in}}p_{\text{in}}+T_{\text{out}}p_{\text{out}}}{10^6}`]]);

/* ---------- research methods ---------- */
N('papers','res','Reading & reproducing papers',['linalg','prob'],'Read in three passes, then reimplement the core idea on a toy problem.','Match one reported number before extending the method. Read the appendix; the details live there.',[],'arXiv, Papers with Code, alphaXiv');
N('ablation','res','Experiment design & ablations',['stats','track'],'Change one thing at a time and attribute gains to components.','Report mean ± std over at least 3 seeds. Tune baselines as hard as your method.',[
['Report',R`\bar x\pm s,\quad s=\sqrt{\tfrac1{n-1}\textstyle\sum(x_i-\bar x)^2}`]]);
N('signif','res','Significance for evals',['stats'],'Is a difference between two models real or noise?','500 items at 80% accuracy: SE ≈ 1.8 points, so gaps under about 3.5 points are within noise. Use paired bootstrap on the same items.',[
['SE of accuracy',R`\operatorname{SE}=\sqrt{\frac{p(1-p)}{n}}`],
['95% CI',R`\hat p\pm1.96\,\operatorname{SE}`]]);
N('bench','res','Benchmarks & contamination',['llmeval'],'Public benchmarks saturate and leak into training data.','Check n-gram overlap with training data, keep a private held-out set, report on fresh items.',[
['13-gram overlap',R`\text{contaminated if any 13-gram of the item appears in training data}`]],'MMLU-Pro, GPQA, SWE-bench, LiveBench');
N('interp','res','Mechanistic interpretability',['trf','linalg','reg'],'Reverse-engineer the features and circuits inside networks.','Sparse autoencoders split activations into interpretable features; probes test what is linearly decodable.',[
['Sparse autoencoder',R`\min\lVert x-W_df(x)\rVert^2+\lambda\lVert f(x)\rVert_1,\ f(x)=\operatorname{ReLU}(W_ex+b)`],
['Residual stream',R`x_L=x_0+\sum_l\operatorname{Attn}_l+\sum_l\operatorname{MLP}_l`]],'Transformer Circuits, TransformerLens');
N('robust','res','Adversarial robustness',['mlp'],'Small worst-case input changes can flip predictions.','Adversarial training helps for vision; for LLMs the analogue is jailbreak and injection red-teaming.',[
['FGSM',R`x'=x+\epsilon\operatorname{sign}\big(\nabla_xL(\theta,x,y)\big)`]],'Goodfellow et al. 2014');
N('ttc','res','Test-time compute',['cot','grpo'],'Spend more inference compute (longer reasoning, sampling, search) to get better answers.','Best-of-N with a reliable verifier is a strong baseline before any training.',[
['Best-of-N',R`\hat y=\arg\max_{y^{(i)},\,i\le N}\ V(x,y^{(i)})`]],'Snell et al. 2024');

/* ---------- learning paths ---------- */
A.P=[
{id:'eng',n:'AI Engineer',s:['linalg','prob','info','mlp','o-adam','attn','tok','trf','lm','decode','prompt','icl','structured','tools','embmodel','chunk','bm25','ann','hybrid','rerank','rag','rageval','react','mcp','memory','guard','llmeval','observ','sft','lora','qlora','quant','kvcache','paged','latency','serving','gpumem','monitor','cicd','cost']},
{id:'res',n:'AI Researcher',s:['linalg','eig','calc','matcalc','prob','mle','info','convex','stats','numerics','l-ce','autodiff','mlp','o-adam','o-adamw','init','norm','resid','attn','mha','pos','trf','lm','pretrain','scaling','mixed','dist','sft','rm','ppo','rlhf','dpo','grpo','flash','moe','ssm','diff','flow','interp','papers','ablation','signif','bench','ttc']},
{id:'gate',n:'Classical ML (GATE DA)',s:['linalg','eig','calc','prob','mle','stats','info','convex','lin','ridge','lasso','logreg','softmax','svm','ksvm','nb','lda','knn','tree','rf','ada','gbm','km','gmm','hier','pca','metrics','cv','mlp']}];
}
