/* AI Atlas data, part 2: deep learning, LLM architecture, training & alignment, inference */
{
const A=window.ATLAS,R=String.raw;
const N=(id,d,n,r,w,t,e,k)=>A.N.push({id,d,n,r:r||[],w:w||'',t:t||'',e:e||[],k:k||''});

/* ---------- deep learning ---------- */
N('autodiff','dl','Automatic differentiation',['calc','matcalc'],'Reverse-mode autodiff records the forward graph and replays it backwards as vector–Jacobian products.','The backward pass costs about 2× the forward. Watch for .detach(), in-place ops and graphs kept alive by stored tensors.',[
['Vector–Jacobian product',R`\bar x=\bar y^\top\frac{\partial y}{\partial x}\quad\text{(one per op, applied in reverse)}`]],'PyTorch autograd, JAX');
N('act','dl','Activation functions',['calc'],'Nonlinearities between layers. Their derivatives scale every backward step.','ReLU or GELU in MLPs and CNNs; SwiGLU in modern LLM feed-forward blocks.',[
['ReLU / GELU',R`\max(0,z),\qquad z\,\Phi(z)`],
['SwiGLU',R`\operatorname{SwiGLU}(x)=\big(\operatorname{Swish}(xW)\odot xV\big)W_2`],
['Sigmoid derivative',R`\sigma'(z)=\sigma(z)(1-\sigma(z))\le\tfrac14`]]);
N('mlp','dl','MLP + backprop',['autodiff','act','l-ce','o-sgd'],'Stacked affine layers and nonlinearities trained by backpropagation.','With softmax + CE the output error is p − y. Overfit one batch first to prove the training loop works.',[
['Forward',R`z^l=W^la^{l-1}+b^l,\quad a^l=\varphi(z^l)`],
['Backward',R`\delta^L=\nabla_aL\odot\varphi'(z^L),\quad\delta^l=(W^{l+1})^\top\delta^{l+1}\odot\varphi'(z^l)`],
['Parameter gradients',R`\frac{\partial L}{\partial W^l}=\delta^l(a^{l-1})^\top,\quad\frac{\partial L}{\partial b^l}=\delta^l`]]);
N('init','dl','Weight initialisation',['mlp','stats'],'Choose initial weight variance so activations and gradients keep their scale through depth.','He for ReLU, Xavier for tanh; LLMs often scale residual-branch outputs down by 1/√(2L).',[
['Xavier / Glorot',R`\operatorname{Var}(W)=\frac{2}{n_{\text{in}}+n_{\text{out}}}`],
['He / Kaiming',R`\operatorname{Var}(W)=\frac{2}{n_{\text{in}}}`]]);
N('norm','dl','Normalisation (BN, LN, RMSNorm)',['mlp','stats'],'Re-centre and re-scale activations to stabilise training.','BatchNorm for CNNs; LayerNorm or RMSNorm in transformers because they do not depend on batch size.',[
['BatchNorm',R`\hat z=\frac{z-\mu_B}{\sqrt{\sigma_B^2+\epsilon}},\quad y=\gamma\hat z+\beta`],
['LayerNorm',R`y=\gamma\odot\frac{x-\mu(x)}{\sqrt{\sigma^2(x)+\epsilon}}+\beta\ \ \text{(over features)}`],
['RMSNorm',R`y=\gamma\odot\frac{x}{\sqrt{\tfrac1d\sum_ix_i^2+\epsilon}}`]]);
N('resid','dl','Residual connections',['mlp'],'Add the input back to each block\'s output so very deep nets can train.','The identity path gives gradients a direct route back, which is what makes 100-layer nets trainable.',[
['Block',R`x_{l+1}=x_l+F(x_l)`],
['Gradient path',R`\frac{\partial x_L}{\partial x_l}=I+\frac{\partial}{\partial x_l}\sum_{i=l}^{L-1}F(x_i)`]],'He et al. 2015, ResNet');
N('cnn','dl','CNN',['mlp','linalg'],'Convolutions share weights over space, giving translation equivariance with few parameters.','Still the best choice for small vision datasets and edge devices, e.g. YOLO-style detectors.',[
['Forward',R`Y=X\star K+b\ \ \text{(cross-correlation)}`],
['Backward',R`\frac{\partial L}{\partial K}=X\star\frac{\partial L}{\partial Y},\quad\frac{\partial L}{\partial X}=\frac{\partial L}{\partial Y}\ast_{\text{full}}\operatorname{rot180}(K)`],
['Output size',R`\Big\lfloor\frac{n+2p-k}{s}\Big\rfloor+1`],
['Parameters',R`(k\cdot k\cdot C_{\text{in}}+1)\cdot C_{\text{out}}`]],'PyTorch, Ultralytics');
N('rnn','dl','RNN & BPTT',['mlp'],'A hidden state carried through time; trained by backprop through time.','Gradients pass through a product of Jacobians, so they vanish or explode. Clip gradients.',[
['Recurrence',R`h_t=\tanh(W_hh_{t-1}+W_xx_t+b)`],
['BPTT',R`\frac{\partial L}{\partial W_h}=\sum_t\sum_{k\le t}\frac{\partial L_t}{\partial h_t}\Big(\prod_{j=k+1}^t\frac{\partial h_j}{\partial h_{j-1}}\Big)\frac{\partial h_k}{\partial W_h}`],
['Jacobian',R`\frac{\partial h_j}{\partial h_{j-1}}=\operatorname{diag}(1-h_j^2)W_h`]]);
N('lstm','dl','LSTM / GRU',['rnn'],'Gated recurrent cells with an additive memory path.','Useful for small streaming or time-series problems; replaced by transformers and SSMs for language.',[
['Cell',R`c_t=f_t\odot c_{t-1}+i_t\odot\tilde c_t,\quad h_t=o_t\odot\tanh(c_t)`],
['Gates',R`f,i,o=\sigma(W[h_{t-1},x_t]+b),\ \tilde c=\tanh(W_c[h_{t-1},x_t]+b_c)`],
['Why it works',R`\frac{\partial c_t}{\partial c_{t-1}}=\operatorname{diag}(f_t)`]]);
N('attn','dl','Attention',['mlp','linalg'],'Each output is a weighted average of values, weighted by query–key similarity.','The core of transformers. Dividing by √d_k keeps softmax out of saturation.',[
['Scaled dot-product',R`\operatorname{Attn}(Q,K,V)=\operatorname{softmax}\Big(\frac{QK^\top}{\sqrt{d_k}}\Big)V`],
['Softmax Jacobian',R`\frac{\partial s_i}{\partial z_j}=s_i(\delta_{ij}-s_j)`],
['Cost',R`O(n^2d)\ \text{time},\ O(n^2)\ \text{memory (naive)}`]],'Bahdanau 2014; Vaswani et al. 2017');
N('emb','dl','Embeddings (word2vec)',['mlp','l-bce'],'Dense vectors learned so that similar items sit close together.','The idea behind every embedding model and the token embedding table of an LLM.',[
['Skip-gram, negative sampling',R`\log\sigma(u_o^\top v_c)+\sum_{k=1}^K\log\sigma(-u_k^\top v_c)`]],'Mikolov et al. 2013');
N('ae','dl','Autoencoder',['mlp','l-mse'],'Compress input to a bottleneck and reconstruct it.','A linear autoencoder with MSE learns the PCA subspace. Used for anomaly detection and as the base of VAEs.',[
['Model',R`\hat x=g_\phi(f_\theta(x))`],
['Loss',R`J=\lVert x-\hat x\rVert^2\ \ \text{or BCE for }[0,1]\text{ inputs}`]]);
N('gnn','dl','Graph neural networks',['mlp','linalg'],'Message passing: each node updates from its neighbours.','For molecules, recommendation, fraud and knowledge graphs. Over-smoothing limits depth to a few layers.',[
['GCN layer',R`H^{(l+1)}=\sigma\big(\tilde D^{-1/2}\tilde A\tilde D^{-1/2}H^{(l)}W^{(l)}\big),\ \tilde A=A+I`]],'PyTorch Geometric, DGL');

/* ---------- LLM architecture ---------- */
N('tok','llm','Tokenisation (BPE)',[],'Split text into subword tokens by repeatedly merging the most frequent adjacent pair.','Tamil, Hindi and code often cost several times more tokens than English. Always count tokens with the model\'s own tokenizer.',[
['BPE step',R`(a,b)^*=\arg\max_{(a,b)}\operatorname{count}(ab),\ \text{replace }ab\to\langle ab\rangle`]],'tiktoken, SentencePiece, HF tokenizers');
N('pos','llm','Positional encoding & RoPE',['attn','linalg'],'Attention is order-blind, so position is injected into q and k.','RoPE is the modern default; it makes the q·k score depend only on relative position.',[
['Sinusoidal',R`PE_{(p,2i)}=\sin\big(p/10000^{2i/d}\big),\ PE_{(p,2i+1)}=\cos\big(p/10000^{2i/d}\big)`],
['RoPE',R`\langle R_mq,\ R_nk\rangle=g(q,k,m-n),\ \ R_m\text{ rotates pair }i\text{ by }m\theta_i,\ \theta_i=10000^{-2i/d}`]],'Su et al. 2021, RoFormer');
N('mha','llm','Multi-head, MQA & GQA',['attn'],'Several attention heads in parallel; MQA and GQA share keys and values across heads.','GQA cuts KV-cache memory by n_heads / n_kv_heads with little quality loss.',[
['Multi-head',R`\operatorname{MHA}(X)=[h_1;\dots;h_H]W^O,\ h_i=\operatorname{Attn}(XW_i^Q,XW_i^K,XW_i^V)`],
['KV size',R`\text{KV cache}\propto n_{\text{kv heads}}\ (\text{MHA}=H,\ \text{GQA}=G,\ \text{MQA}=1)`]]);
N('trf','llm','Transformer block',['mha','norm','resid','pos','act'],'Attention plus a feed-forward network, each wrapped in a residual and a norm.','Pre-norm is the modern default because it trains stably without careful warmup tuning.',[
['Pre-LN block',R`h=x+\operatorname{Attn}(\operatorname{LN}(x)),\quad y=h+\operatorname{FFN}(\operatorname{LN}(h))`],
['Parameters',R`\approx12\,L\,d_{\text{model}}^2\ \text{(excluding embeddings)}`],
['Training compute',R`C\approx6ND\ \text{FLOPs}\ (N\text{ params},D\text{ tokens})`]],'Vaswani et al. 2017; nanoGPT');
N('lm','llm','Decoder-only language model',['trf','tok','l-ce'],'Predicts the next token with a causal mask; the architecture of GPT, Llama, Claude and Gemini.','Perplexity compares models only when they share a tokenizer.',[
['Factorisation',R`p(x)=\prod_tp_\theta(x_t\mid x_{\lt t})`],
['Loss',R`J=-\frac1T\sum_t\log p_\theta(x_t\mid x_{\lt t})`],
['Perplexity',R`\operatorname{PPL}=\exp(J)`]]);
N('encdec','llm','Encoders (BERT) & enc-dec (T5)',['trf'],'Bidirectional encoders trained with masked tokens; encoder–decoder models for seq2seq.','BERT-style encoders still power embeddings, rerankers and classifiers.',[
['Masked LM',R`J=-\sum_{i\in\mathcal M}\log p(x_i\mid x_{\setminus\mathcal M})`]],'Devlin et al. 2018; Raffel et al. 2019');
N('moe','llm','Mixture of Experts',['trf'],'Route each token to the top-k of many feed-forward experts.','Total parameters grow while compute per token stays fixed. Needs a load-balancing loss.',[
['Routing',R`y=\sum_{i\in\operatorname{TopK}(g)}g_i(x)E_i(x),\quad g=\operatorname{softmax}(W_gx)`],
['Load balance (Switch)',R`L_{\text{aux}}=\alpha N\sum_{i=1}^Nf_iP_i`]],'Switch Transformer, Mixtral, DeepSeek-MoE');
N('ssm','llm','State-space models (Mamba)',['rnn','linalg'],'Linear recurrences with input-dependent parameters, linear in sequence length.','Often mixed with attention layers in hybrid models for long context.',[
['Discrete SSM',R`h_t=\bar Ah_{t-1}+\bar Bx_t,\quad y_t=Ch_t,\quad\bar A=e^{\Delta A}`],
['Selective',R`B,C,\Delta\text{ depend on }x_t`]],'Gu & Dao 2023');
N('longctx','llm','Long context',['pos','attn'],'Extend context with RoPE scaling, sliding-window or sparse attention.','A long window is not the same as using it well: test retrieval at depth (needle tests, RULER).',[
['Position interpolation',R`m'=m\cdot\frac{L_{\text{train}}}{L_{\text{target}}}`],
['Sliding window',R`\text{token }t\text{ attends to }[t-w,t]:\ O(nw)`]],'YaRN, Longformer');

/* ---------- training & alignment ---------- */
N('pretrain','train','Pretraining',['lm','o-adamw','lrsched','clip'],'Next-token prediction on trillions of tokens of web, code and books.','Data quality and mixture matter as much as model size. Watch loss spikes; restart from a checkpoint with lower LR.',[
['Objective',R`\min_\theta-\sum_t\log p_\theta(x_t\mid x_{\lt t})`],
['Compute',R`C\approx6ND`]]);
N('scaling','train','Scaling laws',['pretrain'],'Loss falls as a power law in parameters, data and compute.','Use small runs to predict large ones. Compute-optimal is about 20 tokens per parameter; inference-heavy models train longer.',[
['Chinchilla',R`L(N,D)=E+\frac{A}{N^\alpha}+\frac{B}{D^\beta}`],
['Compute-optimal',R`D^*\approx20N`]],'Kaplan et al. 2020; Hoffmann et al. 2022');
N('mixed','train','Mixed precision',['numerics'],'Compute in bf16 or fp16, keep fp32 master weights.','bf16 needs no loss scaling. fp16 does, because small gradients underflow.',[
['Loss scaling (fp16)',R`L'=sL,\quad g=\frac{\nabla L'}{s}`]],'torch.autocast');
N('dist','train','Distributed training',['pretrain','mixed'],'Data, tensor, pipeline and sharded (ZeRO/FSDP) parallelism.','Mixed-precision Adam needs about 16 bytes per parameter before activations; shard it or use activation checkpointing.',[
['Memory per parameter',R`2\,(\text{bf16 }w)+2\,(\text{grad})+4+4+4\,(\text{fp32 }w,m,v)=16\text{ bytes}`],
['ZeRO-3',R`\text{memory}\approx\frac{16\Psi}{N_{\text{GPU}}}+\text{activations}`]],'PyTorch FSDP, DeepSpeed, Megatron-LM');
N('data','train','Data curation & synthetic data',['pretrain'],'Deduplication, quality filtering, mixing and model-generated data.','Near-duplicate removal improves models; check eval sets for contamination before reporting.',[
['MinHash',R`P[h(A)=h(B)]=J(A,B)=\frac{|A\cap B|}{|A\cup B|}`]],'datatrove, Dolma');
N('sft','train','Supervised fine-tuning',['lm'],'Train on prompt–response pairs so the model follows instructions.','Mask the prompt so loss falls only on response tokens. A few thousand clean examples beat many noisy ones.',[
['Loss',R`J=-\sum_{t\in\text{response}}\log p_\theta(y_t\mid x,y_{\lt t})`]],'TRL, Axolotl, Unsloth');
N('lora','train','LoRA',['sft','eig'],'Freeze the base weights and learn a low-rank update.','r = 8–64 is typical. Apply to attention and MLP projections; merge the update into W for zero-overhead inference.',[
['Update',R`h=W_0x+\frac{\alpha}{r}BAx,\ B\in\mathbb R^{d\times r},\ A\in\mathbb R^{r\times k},\ B_0=0`],
['Trainable params',R`r(d+k)\ \text{vs}\ dk`]],'Hu et al. 2021; PEFT');
N('quant','inf','Quantisation',['numerics'],'Store weights (and sometimes activations) in 8 or 4 bits.','4-bit weight-only quantisation usually costs little quality. Activations are harder because of outlier channels.',[
['Affine',R`q=\operatorname{round}(x/s)+z,\quad s=\frac{x_{\max}-x_{\min}}{2^b-1},\quad\hat x=s(q-z)`],
['GPTQ',R`\min_{\hat W}\lVert WX-\hat WX\rVert_2^2\ \ \text{(layer-wise, uses }H=2XX^\top)`]],'bitsandbytes, GPTQ, AWQ, GGUF');
N('qlora','train','QLoRA',['lora','quant'],'LoRA on top of a frozen 4-bit base model.','Fine-tune a 7–8B model on one 24 GB GPU. NF4, double quantisation and paged optimisers.',[
['Forward',R`h=\operatorname{dequant}(W_{\text{NF4}})x+\frac{\alpha}{r}BAx`]],'Dettmers et al. 2023');
N('rm','train','Reward modelling',['sft','l-bce'],'Learn a scalar score from human or AI preference pairs.','Reward models get exploited (reward hacking); keep a KL penalty and refresh preference data.',[
['Bradley–Terry',R`P(y_w\succ y_l\mid x)=\sigma\big(r(x,y_w)-r(x,y_l)\big)`],
['Loss',R`J=-\log\sigma\big(r(x,y_w)-r(x,y_l)\big)`]]);
N('rlhf','train','RLHF (PPO)',['rm','ppo'],'Optimise the policy against the reward model with a KL leash to the reference model.','Costly: four models in memory (policy, reference, reward, value). Many teams use DPO or GRPO instead.',[
['Objective',R`\max_\theta\ \mathbb E_{y\sim\pi_\theta}[r(x,y)]-\beta\,D_{KL}\big(\pi_\theta(\cdot\mid x)\Vert\pi_{\text{ref}}(\cdot\mid x)\big)`]],'Ouyang et al. 2022, InstructGPT');
N('dpo','train','DPO',['rm','l-kl'],'Preference optimisation without a reward model or sampling.','Simple and stable for offline preference data. β ≈ 0.1. Watch both chosen and rejected log-probs falling.',[
['Loss',R`J=-\log\sigma\Big(\beta\log\frac{\pi_\theta(y_w\mid x)}{\pi_{\text{ref}}(y_w\mid x)}-\beta\log\frac{\pi_\theta(y_l\mid x)}{\pi_{\text{ref}}(y_l\mid x)}\Big)`]],'Rafailov et al. 2023');
N('grpo','train','GRPO & RL with verifiable rewards',['ppo','sft'],'Sample a group of answers, score them with a checker, push up the above-average ones.','No value network. Rewards come from unit tests, exact-match maths answers or format checks. The recipe behind recent reasoning models.',[
['Group advantage',R`\hat A_i=\frac{r_i-\operatorname{mean}(r_{1..G})}{\operatorname{std}(r_{1..G})}`],
['Objective',R`\frac1G\sum_i\frac1{|o_i|}\sum_t\min\big(\rho_{i,t}\hat A_i,\operatorname{clip}(\rho_{i,t},1\pm\epsilon)\hat A_i\big)-\beta D_{KL}`]],'Shao et al. 2024, DeepSeekMath');
N('distill','train','Knowledge distillation',['l-kl','sft'],'Train a small student to match a large teacher\'s output distribution.','The usual way to get fast production models. Sequence-level distillation simply runs SFT on teacher outputs.',[
['Loss',R`J=(1-\alpha)\,\text{CE}(y,p_s)+\alpha T^2D_{KL}\big(p_t^{(T)}\Vert p_s^{(T)}\big),\ p^{(T)}=\operatorname{softmax}(z/T)`]],'Hinton et al. 2015');

/* ---------- inference & serving ---------- */
N('decode','inf','Decoding & sampling',['lm'],'Turn next-token probabilities into text: greedy, temperature, top-k, top-p, beam.','T ≈ 0 for extraction and classification; T 0.7–1 with top-p 0.9–0.95 for open writing.',[
['Temperature',R`p_i=\frac{e^{z_i/T}}{\sum_je^{z_j/T}}`],
['Top-p',R`V_p=\text{smallest set with }\textstyle\sum_{i\in V_p}p_i\ge p`]]);
N('kvcache','inf','KV cache',['mha','decode'],'Store past keys and values so each new token attends without recomputing them.','Prefill is compute-bound, decode is memory-bandwidth-bound. The cache often outgrows the weights at long context.',[
['Size',R`2\cdot L\cdot n_{\text{kv}}\cdot d_{\text{head}}\cdot T\cdot B\cdot\text{bytes}`],
['Example',R`\text{Llama-2-7B, fp16: }2\cdot32\cdot32\cdot128\cdot2=0.5\text{ MB per token}`]]);
N('paged','inf','PagedAttention & continuous batching',['kvcache'],'Allocate the KV cache in fixed-size blocks and admit new requests every step.','Raises serving throughput several-fold over static batching. Prefix caching reuses shared system prompts.',[
['Blocks',R`\#\text{blocks}=\lceil T/b\rceil\ \text{per sequence, no contiguous reservation}`]],'vLLM, SGLang, TGI');
N('flash','inf','FlashAttention',['attn','numerics'],'Exact attention computed tile by tile in on-chip SRAM with an online softmax.','2–4× faster and linear memory in sequence length. Used in training and inference.',[
['Online softmax',R`m'=\max(m,m_b),\quad\ell'=e^{m-m'}\ell+e^{m_b-m'}\ell_b`],
['HBM accesses',R`\Theta(Nd+N^2)\ \to\ \Theta(N^2d^2M^{-1})`]],'Dao et al. 2022');
N('spec','inf','Speculative decoding',['decode'],'A small draft model proposes tokens; the large model verifies them in one pass.','Same output distribution as the large model, 2–3× faster when the draft agrees often.',[
['Accept',R`\text{accept }x\sim q\text{ with prob }\min\Big(1,\frac{p(x)}{q(x)}\Big)`],
['On reject',R`x\sim\operatorname{norm}\big(\max(0,p-q)\big)`]],'Leviathan et al. 2023; Medusa, EAGLE');
N('latency','inf','Serving metrics & throughput',['kvcache'],'Time to first token, time per output token, throughput and the memory-bandwidth bound.','Upper bound per sequence ≈ bandwidth / model bytes: a 7B model in bf16 (14 GB) on ~2 TB/s gives at most about 140 tokens/s.',[
['Latency',R`T\approx\text{TTFT}+(n_{\text{out}}-1)\cdot\text{TPOT}`],
['Decode bound',R`\text{tokens/s}\lesssim\frac{\text{memory bandwidth}}{\text{bytes of weights}}`]]);
N('structured','inf','Structured output',['decode'],'Constrain generation to a JSON schema, regex or grammar.','Guarantees parseable output for pipelines and tool calls. Keep schemas shallow and give fields clear names.',[
['Masking',R`z_i\leftarrow-\infty\ \text{for tokens that break the grammar}`]],'Outlines, XGrammar, provider JSON modes');
}
