/* AI Atlas data, part 6: YouTube channels per topic, courses, practice sites, code and reading.
   YouTube links are searches (channel name + topic), so they never break when videos move. */
{
const A=window.ATLAS;
A.CH={
'3b1b':'3Blue1Brown',strang:'Gilbert Strang MIT',ritvik:'ritvikmath',sq:'StatQuest',cs229:'Stanford CS229',ng:'Andrew Ng',brunton:'Steve Brunton',boyd:'Stephen Boyd convex optimization',
cs231n:'Stanford CS231n',kar:'Andrej Karpathy',umar:'Umar Jamil',cs336:'Stanford CS336',yan:'Yannic Kilcher',dlai:'DeepLearning.AI',cs25:'Stanford CS25',anth:'Anthropic',
aicb:'AI Coffee Break',welch:'Welch Labs',silver:'David Silver RL',mi:'Mutual Information',cs285:'Sergey Levine CS285',mit6034:'MIT 6.034 Patrick Winston',gate:'Gate Smashers',nptel:'NPTEL',
chip:'Chip Huyen',mlopsc:'MLOps Community',tmp:'Two Minute Papers',hf:'Hugging Face'};
A.CHLABEL={boyd:'Stephen Boyd',silver:'David Silver',cs285:'Berkeley CS285',mit6034:'MIT 6.034'};
A.YT={math:['3b1b','strang','ritvik'],loss:['sq','ritvik'],opt:['ng','cs231n','brunton'],ml:['sq','cs229','ritvik'],ai:['mit6034','gate','nptel'],
dl:['3b1b','kar','cs231n'],llm:['kar','umar','cs336'],train:['umar','yan','cs336'],inf:['umar','cs336','hf'],rag:['dlai','umar','cs25'],agent:['dlai','anth','cs25'],
gen:['umar','aicb','welch'],rl:['silver','mi','cs285'],ops:['dlai','chip','mlopsc'],res:['yan','aicb','tmp']};
const T=(ids,ch)=>ids.forEach(i=>A.YTT[i]=ch);A.YTT={};
T(['linalg','eig'],['3b1b','strang']);T(['calc'],['3b1b','ritvik']);T(['convex','o-newton','o-lbfgs','o-cg','o-prox','o-linesearch','o-natgrad','o-svrg'],['boyd','brunton']);
T(['o-muon','o-shampoo','o-lion','o-sam','o-adafactor','o-lamb','o-lars','o-radam','o-lookahead','o-amsgrad'],['yan','ng','cs231n']);
T(['mlp','autodiff'],['kar','3b1b','sq']);T(['attn','trf','mha'],['3b1b','kar','umar']);T(['tok','lm'],['kar','umar']);
T(['pca','svm','ksvm'],['sq','mit6034','brunton']);T(['kalman'],['brunton','nptel']);T(['detect','unet'],['cs231n','umar']);T(['diff','flow','cfg','ldm'],['umar','welch','aicb']);
A.YQ={'o-gd':'gradient descent','o-sgd':'stochastic gradient descent','o-closed':'normal equation','o-greedy':'decision tree split','o-boost':'gradient boosting','mlp':'backpropagation','autodiff':'automatic differentiation backpropagation','lm':'GPT language model','trf':'transformer','usearch':'BFS DFS uniform cost search','minimax':'minimax alpha beta pruning','lsa':'TF-IDF','mf':'matrix factorization recommender','tsne':'t-SNE','xgb':'XGBoost','detect':'YOLO object detection','pgm':'REINFORCE policy gradient','dqn':'deep Q learning','l-imp':'gini impurity entropy','l-sse':'k-means','numerics':'floating point bf16','data':'LLM pretraining data','lrsched':'learning rate schedule warmup','reg':'regularization dropout','cai':'constitutional AI','dist':'FSDP ZeRO distributed training','gpumem':'GPU memory LLM','track':'MLflow experiment tracking','serving':'LLM serving vLLM','cicd':'CI/CD LLM evals','cost':'LLM cost optimization','papers':'how to read research papers','ablation':'ablation study','signif':'statistical significance','bench':'LLM benchmarks','ttc':'test-time compute','robust':'adversarial examples','prompt':'prompt engineering','memory':'agent memory','guard':'prompt injection','observ':'LLM observability','llmeval':'LLM as a judge','rageval':'RAG evaluation','ann':'HNSW vector search','hybrid':'hybrid search','qrw':'HyDE query rewriting','chunk':'chunking RAG','structured':'structured output','latency':'LLM inference latency','paged':'PagedAttention','spec':'speculative decoding','decode':'temperature top-p sampling','react':'ReAct agent','tools':'function calling','mcp':'Model Context Protocol','embmodel':'text embeddings','emb':'word2vec','encdec':'BERT','gnn':'graph neural networks','selfsup':'self-supervised learning','seq2seq':'seq2seq attention','clipm':'CLIP','vlm':'vision language models','asr':'Whisper speech recognition','o-ema':'exponential moving average weights','l-lsce':'label smoothing','l-infonce':'contrastive loss InfoNCE','l-pinball':'quantile regression','l-dice':'dice loss','l-focal':'focal loss','l-triplet':'triplet loss'};
/* [name, url, type, what it is, domains, topics] */
A.RES=[
['Deep-ML','https://www.deep-ml.com/problems','Practice','Free coding challenges: implement linear algebra, ML and deep learning from scratch in Python, plus real-dataset labs.',['math','loss','opt','ml','dl','llm'],['linalg','eig','matcalc','stats','lin','ridge','lasso','logreg','softmax','svm','knn','tree','km','pca','nb','metrics','mlp','act','norm','attn','mha','o-sgd','o-mom','o-adam','o-adagrad','o-rms','l-ce','l-bce','l-mse']],
['Kaggle Learn','https://www.kaggle.com/learn','Practice','Short free courses with in-browser exercises: pandas, ML, feature engineering, deep learning.',['ml','dl'],['feat','cv','tree','rf','xgb','mlp']],
['Kaggle competitions','https://www.kaggle.com/competitions','Practice','Real problems with leaderboards; read top solutions afterwards.',['ml','dl','ops'],['feat','cv','xgb','stack','gbm']],
['Tensor Puzzles','https://github.com/srush/Tensor-Puzzles','Practice','21 puzzles: rebuild NumPy functions with only broadcasting and indexing.',['dl','math'],['linalg','autodiff']],
['GPU Puzzles','https://github.com/srush/GPU-Puzzles','Practice','Learn CUDA-style kernels step by step in Python (Numba).',['inf'],['flash','quant','latency']],
['LeetGPU','https://leetgpu.com/','Practice','GPU programming problems and contests.',['inf'],['flash','kvcache']],
['Gymnasium','https://gymnasium.farama.org/','Practice','Standard RL environments to train and test agents.',['rl'],['dqn','pgm','ppo','sarsa','sac','ddpg','bandit']],
['GATE Overflow','https://gateoverflow.in/','Practice','GATE question bank and discussion; mostly CSE, with some DA.',['ai','math','ml'],['usearch','astar','minimax','logic','fol','bn','prob','linalg']],
['Neural Networks: Zero to Hero','https://karpathy.ai/zero-to-hero.html','Course','Karpathy builds neural nets in code, from backprop to a GPT.',['dl','llm'],['mlp','autodiff','tok','lm','trf','attn','norm','emb']],
['3Blue1Brown: neural networks','https://www.3blue1brown.com/topics/neural-networks','Course','Visual series on how networks, backprop, attention and transformers work.',['dl','llm'],['mlp','autodiff','attn','trf']],
['3Blue1Brown: linear algebra','https://www.3blue1brown.com/topics/linear-algebra','Course','The Essence of Linear Algebra, visually.',['math'],['linalg','eig']],
['MIT 18.06 Linear Algebra','https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/','Course','Gilbert Strang\'s classic lectures with problem sets.',['math'],['linalg','eig']],
['StatQuest','https://statquest.org/','Course','Clear, step-by-step videos on statistics and classical ML.',['ml','loss','math'],['stats','lin','logreg','tree','rf','gbm','xgb','ada','pca','svm','nb','knn','km','metrics','cv','l-mse','l-ce']],
['Stanford CS229','https://cs229.stanford.edu/','Course','Machine learning theory and algorithms.',['ml','math'],['lin','logreg','svm','gmm','pca','o-em','mle']],
['Stanford EE364a','https://web.stanford.edu/class/ee364a/','Course','Convex optimisation: theory, duality, algorithms.',['math','opt'],['convex','o-newton','o-gd','o-prox']],
['Stanford CS231n','https://cs231n.stanford.edu/','Course','Deep learning for computer vision; strong on backprop and optimisers.',['dl','opt'],['cnn','detect','unet','vit','o-sgd','o-mom','o-adam','init','norm','reg']],
['Stanford CS224N','https://web.stanford.edu/class/cs224n/','Course','NLP with deep learning, from word vectors to LLMs.',['llm','dl'],['emb','rnn','lstm','seq2seq','attn','trf','encdec','lm']],
['Stanford CS336','https://cs336.stanford.edu/','Course','Language modelling from scratch: tokenisers, training, scaling, inference, alignment.',['llm','train','inf'],['tok','trf','pretrain','scaling','dist','mixed','flash','kvcache','data','sft','dpo','grpo']],
['MIT 6.034 Artificial Intelligence','https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/','Course','Patrick Winston\'s lectures on search, games, constraints and learning.',['ai'],['usearch','astar','minimax','csp','svm','bn']],
['MIT 6.S191','https://introtodeeplearning.com/','Course','Fast, open introduction to deep learning.',['dl','gen'],['mlp','cnn','rnn','vae','gan','diff']],
['fast.ai Practical Deep Learning','https://course.fast.ai/','Course','Top-down, code-first deep learning, including diffusion from scratch.',['dl','gen'],['cnn','lrsched','diff','emb']],
['David Silver RL lectures','https://www.davidsilver.uk/teaching/','Course','The classic UCL reinforcement learning course.',['rl'],['mdp','sarsa','dqn','pgm','ac','bandit','mcts']],
['Berkeley CS285 Deep RL','https://rail.eecs.berkeley.edu/deeprlcourse/','Course','Sergey Levine\'s deep reinforcement learning course.',['rl'],['pgm','ac','ppo','sac','ddpg','dqn']],
['OpenAI Spinning Up','https://spinningup.openai.com/','Course','Deep RL background, key papers and clean reference implementations.',['rl'],['pgm','ppo','sac','ddpg','ac']],
['Hugging Face Learn','https://huggingface.co/learn','Course','Free LLM, Agents, Deep RL, Diffusion and Audio courses with notebooks.',['llm','agent','rl','gen','train'],['sft','lora','tools','react','diff','ppo','dqn','asr']],
['DeepLearning.AI short courses','https://www.deeplearning.ai/short-courses/','Course','One-to-two-hour courses on RAG, agents, evaluation, fine-tuning and more.',['rag','agent','ops','train'],['rag','rageval','react','tools','llmeval','sft','prompt']],
['Anthropic courses','https://github.com/anthropics/courses','Course','Prompt engineering, real-world prompting, prompt evaluations and tool use (archived, still useful).',['agent'],['prompt','tools','llmeval']],
['LLM Course (Maxime Labonne)','https://github.com/mlabonne/llm-course','Course','Roadmaps and Colab notebooks for LLM fundamentals, fine-tuning and deployment.',['llm','train','inf'],['sft','lora','qlora','dpo','quant','rag']],
['MCP Security Fundamentals (freeCodeCamp)','https://www.freecodecamp.org/news/secure-your-ai-agents-free-model-context-protocol-mcp-security-course/','Course','Free 2-hour video on how agents get exploited (command injection, privilege escalation, token leaks) and how to defend MCP setups with architectural boundaries.',['agent'],['mcp','guard','tools']],
['Agent Harness Engineering (DeepLearning.AI)','https://www.deeplearning.ai/short-courses/agent-harness-engineering/','Course','One-hour Andrew Ng course: wrap an LLM in a loop with tools, guardrails, memory and context compaction to build a working file-organising agent.',['agent'],['react','tools','guard','memory']],
['5-Day AI Evaluation Intensive (Google & Kaggle)','https://www.kaggle.com/competitions/5-day-ai-evaluation-intensive-course-with-google/overview','Course','Free live course (25–29 Jan 2027) on testing agents properly instead of by vibe: daily whitepaper, codelab, benchmark case study and livestream.',['agent','res'],['llmeval','bench','observ']],
['MLOps Zoomcamp','https://github.com/DataTalksClub/mlops-zoomcamp','Course','Free MLOps course: tracking, orchestration, deployment, monitoring.',['ops'],['track','serving','monitor','cicd']],
['micrograd','https://github.com/karpathy/micrograd','Code','A tiny autograd engine; read it to understand backprop completely.',['dl'],['autodiff','mlp']],
['minbpe','https://github.com/karpathy/minbpe','Code','Minimal byte-pair encoding tokenizer.',['llm'],['tok']],
['nanochat','https://github.com/karpathy/nanochat','Code','Full small ChatGPT pipeline: tokenizer, pretraining, SFT, RL, serving.',['llm','train'],['lm','pretrain','sft','grpo']],
['nanoGPT','https://github.com/karpathy/nanoGPT','Code','Classic minimal GPT training code (now deprecated in favour of nanochat).',['llm'],['lm','pretrain','trf']],
['ML Engineering open book','https://github.com/stas00/ml-engineering','Code','Practical guide to training and serving large models: hardware, parallelism, debugging.',['train','inf','ops'],['dist','mixed','gpumem','serving']],
['vLLM docs','https://docs.vllm.ai/','Code','Docs for the most used open LLM serving engine.',['inf'],['paged','kvcache','spec','quant','serving']],
['Model Context Protocol docs','https://modelcontextprotocol.io/','Code','Spec and guides for building MCP servers and clients.',['agent'],['mcp','tools']],
['An overview of gradient descent optimization algorithms','https://www.ruder.io/optimizing-gradient-descent/','Reading','Sebastian Ruder\'s classic survey: SGD, momentum, NAG, AdaGrad, AdaDelta, RMSProp, Adam and more.',['opt'],['o-gd','o-sgd','o-mom','o-nag','o-adagrad','o-adadelta','o-rms','o-adam','o-adamax','o-nadam','o-amsgrad']],
['Why Momentum Really Works','https://distill.pub/2017/momentum/','Reading','Interactive Distill article by Gabriel Goh.',['opt'],['o-mom','o-nag','o-gd']],
['Muon: an optimizer for hidden layers','https://kellerjordan.github.io/posts/muon/','Reading','Keller Jordan\'s post introducing Muon.',['opt'],['o-muon']],
['The Matrix Calculus You Need for Deep Learning','https://explained.ai/matrix-calculus/','Reading','Terence Parr and Jeremy Howard.',['math','dl'],['matcalc','autodiff','calc']],
['Seeing Theory','https://seeing-theory.brown.edu/','Reading','Interactive visual introduction to probability and statistics.',['math'],['prob','stats','mle']],
['Neural Networks and Deep Learning','http://neuralnetworksanddeeplearning.com/','Reading','Michael Nielsen\'s free online book on backprop and training.',['dl'],['mlp','init','reg','act']],
['Understanding LSTM Networks','https://colah.github.io/posts/2015-08-Understanding-LSTMs/','Reading','Chris Olah\'s classic illustrated explanation.',['dl'],['lstm','rnn']],
['The Illustrated Transformer','https://jalammar.github.io/illustrated-transformer/','Reading','Jay Alammar\'s visual walk-through.',['llm','dl'],['trf','attn','mha']],
['The Annotated Transformer','https://nlp.seas.harvard.edu/annotated-transformer/','Reading','The original paper, line by line, in PyTorch.',['llm'],['trf','attn','pos']],
['The Illustrated Stable Diffusion','https://jalammar.github.io/illustrated-stable-diffusion/','Reading','How text encoder, UNet and autoencoder fit together.',['gen'],['ldm','diff','clipm','unet']],
['What are Diffusion Models?','https://lilianweng.github.io/posts/2021-07-11-diffusion-models/','Reading','Lilian Weng\'s derivation-heavy overview.',['gen'],['diff','cfg','ldm','flow']],
['LLM Powered Autonomous Agents','https://lilianweng.github.io/posts/2023-06-23-agent/','Reading','Lilian Weng on planning, memory and tool use.',['agent'],['react','memory','tools','multiagent']],
['Building effective agents','https://www.anthropic.com/engineering/building-effective-agents','Reading','Anthropic\'s guide to agent and workflow patterns.',['agent'],['multiagent','react','tools','prompt']],
['A Visual Guide to Quantization','https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-quantization','Reading','Maarten Grootendorst explains LLM quantisation visually.',['inf','train'],['quant','qlora']],
['Transformer Circuits Thread','https://transformer-circuits.pub/','Reading','Anthropic\'s interpretability research.',['res'],['interp']],
['Lil\'Log','https://lilianweng.github.io/','Reading','Lilian Weng\'s long-form posts across RL, alignment, diffusion and agents.',['res','train','rl','gen'],[]],
['Distill','https://distill.pub/','Reading','Interactive research articles on how neural networks work.',['dl','res'],['interp']],
['Chip Huyen\'s blog','https://huyenchip.com/blog/','Reading','Applied ML and LLM engineering.',['ops','agent'],['llmeval','serving','monitor']],
['Eugene Yan','https://eugeneyan.com/','Reading','Practical writing on RecSys, RAG, evals and LLM patterns.',['rag','ops'],['rag','rageval','llmeval','mf']],
['Hugging Face blog','https://huggingface.co/blog','Reading','Hands-on posts on training, fine-tuning and serving open models.',['train','inf','llm'],['sft','dpo','quant','lora']]
];
}
