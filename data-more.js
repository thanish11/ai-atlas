/* AI Atlas data, part 4: more optimisers, losses, classical ML, classical AI, DL, RL, alignment; updated paths */
{
const A=window.ATLAS,R=String.raw;
const N=(id,d,n,r,w,t,e,k)=>A.N.push({id,d,n,r:r||[],w:w||'',t:t||'',e:e||[],k:k||''});
A.D.splice(3,0,['ai','Classical AI & reasoning','#d6b88c']);

/* ---------- gradient-descent variants & optimisers ---------- */
const O=(id,n,r,w,t,e,k)=>N('o-'+id,'opt',n,r,w,t,e,k);
O('linesearch','Line search (Armijo backtracking)',['o-gd'],'Pick the step size each iteration by shrinking it until the loss drops enough.','Standard inside L-BFGS and conjugate gradient. Rarely used with noisy mini-batches.',[
['Armijo condition',R`f(\theta-\eta g)\le f(\theta)-c\,\eta\lVert g\rVert^2,\quad c\approx10^{-4}`],
['Backtrack',R`\eta\leftarrow\beta\eta\ \ (\beta\approx0.5)\ \text{until the condition holds}`]]);
O('adadelta','AdaDelta',['o-rms'],'RMSProp with the learning rate replaced by a running average of past updates.','No global learning rate to tune, but it is usually beaten by Adam today.',[
['Gradient average',R`E[g^2]\leftarrow\rho E[g^2]+(1-\rho)g^2`],
['Update',R`\Delta\theta=-\frac{\sqrt{E[\Delta\theta^2]+\epsilon}}{\sqrt{E[g^2]+\epsilon}}\,g,\quad E[\Delta\theta^2]\leftarrow\rho E[\Delta\theta^2]+(1-\rho)\Delta\theta^2`]],'Zeiler 2012');
O('adamax','Adamax',['o-adam'],'Adam with the second moment replaced by an infinity norm.','Stable for embeddings and sparse gradients; no ε needed in the denominator.',[
['Infinity norm',R`u\leftarrow\max(\beta_2u,\ |g|)`],
['Update',R`\theta\leftarrow\theta-\frac{\eta}{1-\beta_1^t}\,\frac{m}{u}`]],'Kingma & Ba 2014');
O('nadam','Nadam',['o-adam','o-nag'],'Adam with Nesterov look-ahead folded into the momentum term.','Often slightly faster than Adam early in training; same hyperparameters.',[
['Update',R`\theta\leftarrow\theta-\frac{\eta}{\sqrt{\hat v}+\epsilon}\Big(\beta_1\hat m+\frac{(1-\beta_1)g}{1-\beta_1^t}\Big)`]],'Dozat 2016');
O('amsgrad','AMSGrad',['o-adam'],'Adam that never lets the second-moment estimate shrink.','Fixes a convergence counterexample for Adam; in practice gains are small.',[
['Max of past v',R`\hat v_t=\max(\hat v_{t-1},v_t),\quad\theta\leftarrow\theta-\eta\frac{m_t}{\sqrt{\hat v_t}+\epsilon}`]],'Reddi et al. 2018');
O('radam','RAdam',['o-adam'],'Adam with an automatic warmup that rectifies the variance of the adaptive rate early on.','Less sensitive to warmup length; many teams still just use AdamW with warmup.',[
['SMA length',R`\rho_\infty=\frac2{1-\beta_2}-1,\quad\rho_t=\rho_\infty-\frac{2t\beta_2^t}{1-\beta_2^t}`],
['Rectifier (if ρ_t > 4)',R`r_t=\sqrt{\frac{(\rho_t-4)(\rho_t-2)\rho_\infty}{(\rho_\infty-4)(\rho_\infty-2)\rho_t}},\quad\theta\leftarrow\theta-\eta\,r_t\frac{\hat m}{\sqrt{\hat v}+\epsilon}`],
['Otherwise',R`\theta\leftarrow\theta-\eta\,\hat m\ \ \text{(plain momentum)}`]],'Liu et al. 2019');
O('lion','Lion',['o-mom','o-adamw'],'Sign-based update discovered by program search; keeps only momentum.','Uses half of AdamW\'s optimiser memory. Use a 3–10× smaller learning rate and a larger weight decay than AdamW.',[
['Update',R`c=\beta_1m+(1-\beta_1)g,\quad\theta\leftarrow\theta-\eta\big(\operatorname{sign}(c)+\lambda\theta\big)`],
['Momentum',R`m\leftarrow\beta_2m+(1-\beta_2)g,\quad\beta_1=0.9,\ \beta_2=0.99`]],'Chen et al. 2023');
O('lars','LARS',['o-mom'],'Layer-wise learning rate scaled by the ratio of weight norm to gradient norm.','For very large-batch CNN training (batch 8k–32k).',[
['Local rate',R`\eta_l=\eta\cdot\tau\frac{\lVert w_l\rVert}{\lVert\nabla L(w_l)\rVert+\lambda\lVert w_l\rVert}`]],'You et al. 2017');
O('lamb','LAMB',['o-adamw','o-lars'],'Adam with LARS-style per-layer trust ratio.','Trained BERT with batch size 32k; the large-batch choice for transformers.',[
['Update',R`r=\frac{\hat m}{\sqrt{\hat v}+\epsilon}+\lambda\theta,\quad\theta_l\leftarrow\theta_l-\eta\frac{\phi(\lVert\theta_l\rVert)}{\lVert r_l\rVert}r_l`]],'You et al. 2019');
O('adafactor','Adafactor',['o-rms'],'Stores row and column averages of the squared gradient instead of the full matrix.','Second-moment memory drops from O(nm) to O(n + m) per weight matrix. Used for T5 and PaLM.',[
['Factored moments',R`R\leftarrow\beta_2R+(1-\beta_2)(G^2)\mathbf 1_m,\quad C\leftarrow\beta_2C+(1-\beta_2)\mathbf 1_n^\top(G^2)`],
['Estimate',R`\hat V=\frac{RC}{\mathbf 1_n^\top R},\quad U=\frac{G}{\sqrt{\hat V}}\ \text{(then clipped)}`]],'Shazeer & Stern 2018');
O('shampoo','Shampoo',['o-adagrad','eig'],'Full-matrix AdaGrad approximated by left and right preconditioners per weight matrix.','Strong results at scale; matrix roots are costly, so they are recomputed every few hundred steps.',[
['Preconditioners',R`L\leftarrow L+GG^\top,\quad R\leftarrow R+G^\top G`],
['Update',R`W\leftarrow W-\eta\,L^{-1/4}GR^{-1/4}`]],'Gupta et al. 2018');
O('muon','Muon',['o-mom','eig'],'Momentum whose update matrix is orthogonalised with a Newton–Schulz iteration.','For 2-D hidden-layer weights only; embeddings, norms and the output head stay on AdamW.',[
['Momentum',R`M\leftarrow\beta M+G`],
['Orthogonalise',R`O=\operatorname{NS}_5(M)\approx UV^\top\ \text{ where }M=U\Sigma V^\top`],
['Newton–Schulz step',R`X\leftarrow aX+b(XX^\top)X+c(XX^\top)^2X,\ (a,b,c)=(3.4445,-4.7750,2.0315)`],
['Update',R`W\leftarrow W-\eta\,O`]],'Jordan et al. 2024 (blog); Liu et al. 2025, Moonlight');
O('lbfgs','L-BFGS',['o-newton','o-linesearch'],'Quasi-Newton: build an inverse-Hessian estimate from the last m gradient differences.','The default solver for scikit-learn logistic regression. Best for full-batch, smooth, deterministic problems.',[
['Secant condition',R`B_{k+1}s_k=y_k,\quad s_k=\theta_{k+1}-\theta_k,\ y_k=g_{k+1}-g_k`],
['BFGS inverse update',R`H_{k+1}=(I-\rho_ks_ky_k^\top)H_k(I-\rho_ky_ks_k^\top)+\rho_ks_ks_k^\top,\ \rho_k=\frac1{y_k^\top s_k}`],
['L-BFGS',R`\text{keep the last }m\approx10\text{ pairs; compute }H_kg\text{ by the two-loop recursion}`]],'Nocedal & Wright, ch. 7');
O('cg','Conjugate gradient',['o-gd','o-linesearch'],'Each new direction is conjugate to the previous ones.','Solves an n-dimensional quadratic in at most n steps. Used in Hessian-free optimisation and TRPO.',[
['Direction',R`d_k=-g_k+\beta_kd_{k-1},\quad\beta_k^{FR}=\frac{g_k^\top g_k}{g_{k-1}^\top g_{k-1}}`],
['Step',R`\theta_{k+1}=\theta_k+\alpha_kd_k\ \ (\alpha_k\text{ by line search})`]]);
O('natgrad','Natural gradient & K-FAC',['o-newton','l-kl'],'Steepest descent measured in KL divergence between output distributions, not in parameter distance.','K-FAC approximates the Fisher per layer as a Kronecker product so it can be inverted cheaply.',[
['Update',R`\theta\leftarrow\theta-\eta F^{-1}\nabla L,\quad F=\mathbb E\big[\nabla\log p\,\nabla\log p^\top\big]`],
['K-FAC',R`F_l\approx A_{l-1}\otimes G_l\ \Rightarrow\ F_l^{-1}\approx A_{l-1}^{-1}\otimes G_l^{-1}`]],'Amari 1998; Martens & Grosse 2015');
O('sam','SAM (sharpness-aware)',['o-sgd'],'Take the gradient at the worst nearby point to find flat minima.','Often improves generalisation; costs two forward–backward passes per step.',[
['Perturbation',R`\hat\epsilon=\rho\frac{g}{\lVert g\rVert}`],
['Update',R`\theta\leftarrow\theta-\eta\nabla L(\theta+\hat\epsilon)`]],'Foret et al. 2020');
O('svrg','SVRG (variance reduction)',['o-sgd'],'Correct each stochastic gradient with a periodically computed full gradient.','Linear convergence on strongly convex finite sums. Rarely helps deep nets.',[
['Gradient',R`\tilde g=\nabla L_i(\theta)-\nabla L_i(\tilde\theta)+\nabla J(\tilde\theta)`]],'Johnson & Zhang 2013');
O('prox','Proximal gradient (ISTA / FISTA)',['o-gd','convex'],'Gradient step on the smooth part, then a proximal step on the non-smooth part.','The clean way to optimise L1 and other non-differentiable penalties.',[
['Update',R`\theta\leftarrow\operatorname{prox}_{\eta h}\big(\theta-\eta\nabla f(\theta)\big)`],
['L1 prox',R`\operatorname{prox}_{\eta\lambda\lVert\cdot\rVert_1}(v)=\operatorname{sign}(v)\max(|v|-\eta\lambda,0)`],
['FISTA',R`\text{adds Nesterov momentum: }O(1/t)\to O(1/t^2)`]],'Beck & Teboulle 2009');
O('ema','EMA / Polyak averaging',['o-sgd'],'Evaluate with a running average of the weights instead of the latest weights.','Standard for diffusion models and self-supervised teachers; β = 0.999–0.9999.',[
['EMA',R`\bar\theta\leftarrow\beta\bar\theta+(1-\beta)\theta`],
['Polyak',R`\bar\theta_T=\frac1T\sum_{t=1}^T\theta_t`]]);
O('lookahead','Lookahead',['o-sgd'],'An inner optimiser takes k fast steps, then slow weights move part-way toward them.','k = 5, α = 0.5. Wraps any optimiser and reduces variance.',[
['Slow update',R`\phi\leftarrow\phi+\alpha(\theta_k-\phi),\quad\theta_0\leftarrow\phi`]],'Zhang et al. 2019');

/* ---------- more losses ---------- */
const L=(id,n,r,f,d,t)=>N('l-'+id,'opt',n,r,'',t,[['Definition',f],['Derivative',d]]);
L('focal','Focal loss',['l-bce'],R`FL=-\alpha_t(1-p_t)^\gamma\log p_t,\quad p_t=\begin{cases}p&y=1\\1-p&y=0\end{cases}`,R`\frac{\partial FL}{\partial p_t}=\alpha_t\Big[\gamma(1-p_t)^{\gamma-1}\log p_t-\frac{(1-p_t)^\gamma}{p_t}\Big]`,'Down-weights easy examples; γ = 2 is the usual default. Made one-stage dense detectors competitive.');
L('dice','Dice / soft IoU',['metrics'],R`L=1-\frac{2\sum_ip_ig_i}{\sum_ip_i+\sum_ig_i}`,R`\frac{\partial L}{\partial p_j}=-\frac{2g_jS-2I}{S^2},\ S=\sum p_i+\sum g_i,\ I=\sum p_ig_i`,'For segmentation with tiny foreground regions; often summed with cross-entropy.');
L('triplet','Triplet loss',['emb'],R`L=\max\big(0,\lVert a-p\rVert^2-\lVert a-n\rVert^2+m\big)`,R`\frac{\partial L}{\partial a}=2(n-p),\ \frac{\partial L}{\partial p}=2(p-a),\ \frac{\partial L}{\partial n}=2(a-n)\ \ \text{(when active)}`,'Face recognition and metric learning. Mine hard negatives or most triplets give zero gradient.');
L('infonce','InfoNCE / contrastive',['l-ce'],R`L=-\log\frac{e^{s(q,k^+)/\tau}}{\sum_je^{s(q,k_j)/\tau}}`,R`\frac{\partial L}{\partial s_j}=\frac{p_j-\mathbb 1[j=+]}{\tau}`,'Cross-entropy over similarities. Bigger batches give more negatives; τ ≈ 0.05–0.1.');
L('pinball','Pinball (quantile) loss',['l-mae'],R`L_\tau(r)=\max\big(\tau r,(\tau-1)r\big),\ r=y-\hat y`,R`\frac{\partial L}{\partial\hat y}=\begin{cases}-\tau&y\gt\hat y\\1-\tau&y\lt\hat y\end{cases}`,'Predicts the τ-quantile. Train τ = 0.1 and 0.9 for an 80% prediction interval.');
L('lsce','Label-smoothed cross-entropy',['l-ce'],R`y^{LS}=(1-\varepsilon)y+\frac{\varepsilon}{K},\quad L=-\sum_ky_k^{LS}\log p_k`,R`\frac{\partial L}{\partial z}=p-y^{LS}`,'ε = 0.1 is common. Improves calibration; avoid when training a teacher for distillation.');

/* ---------- more classical ML ---------- */
N('enet','ml','Elastic net',['ridge','lasso'],'L1 and L2 penalties together.','Keeps groups of correlated features instead of picking one at random as Lasso does.',[
['Objective',R`J=\tfrac1{2m}\lVert Xw-y\rVert^2+\lambda\Big(\alpha\lVert w\rVert_1+\tfrac{1-\alpha}2\lVert w\rVert_2^2\Big)`],
['Coordinate update',R`w_j\leftarrow\frac{S_{\lambda\alpha}(\rho_j)}{z_j+\lambda(1-\alpha)}`]],'glmnet');
N('poly','ml','Polynomial & basis regression',['lin'],'Linear regression on nonlinear features of x.','High degree overfits fast; prefer splines or regularise. Scale x first.',[
['Basis',R`\phi(x)=[1,x,x^2,\dots,x^p],\quad\hat y=w^\top\phi(x)`],
['Solution',R`w=(\Phi^\top\Phi)^{-1}\Phi^\top y`]]);
N('blr','ml','Bayesian linear regression',['ridge','mle'],'A Gaussian posterior over the weights instead of a single estimate.','Gives calibrated uncertainty for free. The posterior mean equals ridge with λ = α/β.',[
['Posterior',R`S_N^{-1}=\alpha I+\beta\Phi^\top\Phi,\quad m_N=\beta S_N\Phi^\top y`],
['Predictive variance',R`\sigma^2(x)=\frac1\beta+\phi(x)^\top S_N\phi(x)`]],'Bishop, PRML ch. 3');
N('gp','ml','Gaussian processes',['blr','ksvm'],'A prior over functions defined by a kernel; predictions come with error bars.','Exact inference is O(n³), fine up to a few thousand points. Fit kernel hyperparameters by marginal likelihood.',[
['Predictive mean',R`\mu_*=k_*^\top(K+\sigma^2I)^{-1}y`],
['Predictive variance',R`\sigma_*^2=k(x_*,x_*)-k_*^\top(K+\sigma^2I)^{-1}k_*`],
['Marginal likelihood',R`\log p(y\mid X)=-\tfrac12y^\top K_y^{-1}y-\tfrac12\log|K_y|-\tfrac n2\log2\pi`]],'Rasmussen & Williams 2006');
N('svr','ml','Support vector regression',['svm'],'Fit a tube of width ε around the data; points inside cost nothing.','Kernelises like SVM. Scale both X and y.',[
['ε-insensitive loss',R`L=\max(0,\ |y-f(x)|-\varepsilon)`],
['Objective',R`\min\tfrac12\lVert w\rVert^2+C\sum_i(\xi_i+\xi_i^*)`]]);
N('bag','ml','Bagging',['tree','stats'],'Average models trained on bootstrap resamples.','Cuts variance of unstable learners like deep trees. Random forest is bagging plus feature subsampling.',[
['Estimate',R`\hat f(x)=\frac1B\sum_{b=1}^B\hat f_b(x)`],
['Out-of-bag share',R`(1-\tfrac1n)^n\to e^{-1}\approx0.368`]],'Breiman 1996');
N('stack','ml','Stacking',['cv'],'Train a meta-model on the out-of-fold predictions of several base models.','Use out-of-fold predictions only, or the meta-model learns from leaked labels.',[
['Meta-model',R`\hat y=g\big(f_1(x),\dots,f_K(x)\big)`]]);
N('iforest','ml','Isolation forest',['tree'],'Anomalies are isolated in fewer random splits.','Fast unsupervised anomaly detection on tabular data. Set contamination to your expected anomaly rate.',[
['Score',R`s(x,n)=2^{-\mathbb E[h(x)]/c(n)},\quad c(n)=2H(n-1)-\frac{2(n-1)}n`],
['Read',R`s\to1:\ \text{anomaly},\quad s\lesssim0.5:\ \text{normal}`]],'Liu et al. 2008');
N('spectral','ml','Spectral clustering',['eig','km'],'Cluster the rows of the Laplacian\'s smallest eigenvectors.','Finds non-convex clusters that k-means misses. Build the graph with k-NN or an RBF kernel.',[
['Laplacian',R`L=D-W,\quad L_{\text{sym}}=I-D^{-1/2}WD^{-1/2}`],
['Steps',R`U=[u_1..u_k]\text{ (smallest eigenvectors)}\to\text{k-means on rows of }U`]]);
N('ica','ml','ICA',['pca','info'],'Unmix signals into statistically independent, non-Gaussian sources.','Classic for EEG artefacts and audio source separation. Whiten the data first.',[
['Model',R`x=As,\quad\hat s=Wx`],
['FastICA',R`w\leftarrow\mathbb E[x\,g(w^\top x)]-\mathbb E[g'(w^\top x)]w,\ \text{then }w\leftarrow w/\lVert w\rVert`]],'Hyvärinen & Oja 2000');
N('nmf','ml','Non-negative matrix factorisation',['eig'],'Factor X ≈ WH with all entries non-negative, giving additive parts.','Topic modelling and audio spectrograms. Several random restarts help.',[
['Multiplicative updates',R`H\leftarrow H\odot\frac{W^\top X}{W^\top WH},\quad W\leftarrow W\odot\frac{XH^\top}{WHH^\top}`]],'Lee & Seung 1999');
N('lsa','ml','TF-IDF, LSA & topic models',['eig'],'Weight terms by rarity, then reduce with truncated SVD (LSA) or a probabilistic topic model (LDA).','Strong, cheap baseline for text classification and search. Latent Dirichlet allocation is unrelated to linear discriminant analysis.',[
['TF-IDF',R`\text{tfidf}(t,d)=\text{tf}(t,d)\cdot\log\frac{N}{\text{df}(t)}`],
['LSA',R`X\approx U_k\Sigma_kV_k^\top`]],'scikit-learn, gensim');
N('apriori','ml','Association rules (Apriori)',['prob'],'Find itemsets that co-occur often and rules between them.','Market-basket analysis. FP-growth is faster on large data.',[
['Support / confidence',R`\operatorname{supp}(X)=\frac{|\{t:X\subseteq t\}|}{N},\quad\operatorname{conf}(X\Rightarrow Y)=\frac{\operatorname{supp}(X\cup Y)}{\operatorname{supp}(X)}`],
['Lift',R`\operatorname{lift}=\frac{\operatorname{conf}(X\Rightarrow Y)}{\operatorname{supp}(Y)}`],
['Apriori property',R`\text{every subset of a frequent itemset is frequent}`]],'Agrawal & Srikant 1994');
N('mf','ml','Matrix factorisation (recommenders)',['o-sgd','eig'],'Learn user and item vectors whose dot product predicts the rating.','Add biases and regularisation. ALS parallelises well; implicit feedback needs weighted variants.',[
['Prediction',R`\hat r_{ui}=\mu+b_u+b_i+p_u^\top q_i`],
['SGD',R`e=r_{ui}-\hat r_{ui},\ p_u\leftarrow p_u+\eta(eq_i-\lambda p_u),\ q_i\leftarrow q_i+\eta(ep_u-\lambda q_i)`]],'Koren, Bell & Volinsky 2009');
N('bo','ml','Bayesian optimisation',['gp','cv'],'Fit a surrogate to past trials and pick the next one by an acquisition function.','For expensive hyperparameter searches. Optuna\'s default sampler is TPE, a related idea.',[
['Expected improvement',R`\text{EI}(x)=(\mu-f^+)\Phi(Z)+\sigma\varphi(Z),\quad Z=\frac{\mu-f^+}{\sigma}`]],'Snoek et al. 2012; Optuna');
N('arima','ml','ARIMA & time series',['stats','lin'],'Autoregressive and moving-average terms on a differenced series.','Check stationarity first; read p and q from PACF and ACF. Always backtest with time-ordered splits.',[
['ARIMA(p,d,q)',R`\Big(1-\sum_{i=1}^p\phi_iL^i\Big)(1-L)^dy_t=\Big(1+\sum_{j=1}^q\theta_jL^j\Big)\varepsilon_t`]],'statsmodels; Hyndman, Forecasting: Principles and Practice');

/* ---------- classical AI & reasoning ---------- */
N('usearch','ai','Uninformed search',[],'BFS, DFS, uniform-cost and iterative deepening search over a state graph.','b = branching factor, d = depth of the shallowest goal, m = maximum depth.',[
['BFS',R`O(b^d)\text{ time and space; optimal for unit costs}`],
['DFS',R`O(b^m)\text{ time},\ O(bm)\text{ space; not complete on infinite graphs}`],
['UCS',R`\text{expand lowest }g(n);\ \text{optimal for positive costs}`],
['IDS',R`O(b^d)\text{ time},\ O(bd)\text{ space}`]],'Russell & Norvig ch. 3');
N('astar','ai','A* & informed search',['usearch'],'Best-first search ordered by cost so far plus a heuristic estimate.','A* is optimal when h never overestimates. Greedy best-first uses h alone: fast but not optimal.',[
['Priority',R`f(n)=g(n)+h(n)`],
['Admissible',R`h(n)\le h^*(n)`],
['Consistent',R`h(n)\le c(n,a,n')+h(n')`]],'Hart, Nilsson & Raphael 1968');
N('minimax','ai','Adversarial search (minimax, α-β)',['usearch'],'Choose moves assuming the opponent plays optimally; prune branches that cannot matter.','With perfect move ordering, α-β halves the effective depth cost.',[
['Minimax',R`V(s)=\begin{cases}\max_aV(s')&\text{MAX}\\\min_aV(s')&\text{MIN}\end{cases}`],
['Prune',R`\text{stop expanding when }\alpha\ge\beta;\ \text{best case }O(b^{m/2})`]],'Knuth & Moore 1975');
N('csp','ai','Constraint satisfaction',['usearch'],'Assign values to variables subject to constraints.','Backtracking with MRV ordering and forward checking solves most puzzles and schedules fast.',[
['AC-3',R`O(cd^3)\ \ (c\text{ constraints},\ d\text{ domain size})`]]);
N('logic','ai','Propositional logic & resolution',[],'Sentences, models, entailment and proof by resolution.','To prove KB ⊨ α, convert KB ∧ ¬α to CNF and resolve until the empty clause appears.',[
['Entailment',R`KB\models\alpha\iff KB\land\neg\alpha\ \text{is unsatisfiable}`],
['Resolution',R`\frac{a\lor b,\quad\neg b\lor c}{a\lor c}`],
['Equivalences',R`p\Rightarrow q\equiv\neg p\lor q,\quad\neg(p\land q)\equiv\neg p\lor\neg q`]]);
N('fol','ai','First-order logic',['logic'],'Objects, predicates, functions and quantifiers.','Inference by unification with resolution, or forward and backward chaining on Horn clauses.',[
['Quantifier duality',R`\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)`],
['Unification',R`\text{UNIFY}(P(x,b),P(a,y))=\{x/a,\ y/b\}`]]);
N('bn','ai','Bayesian networks',['prob'],'A DAG whose nodes are variables; each node depends only on its parents.','d-separation reads conditional independences straight off the graph.',[
['Factorisation',R`P(X_1,\dots,X_n)=\prod_iP(X_i\mid\text{Parents}(X_i))`],
['Parameters (binary)',R`\sum_i2^{|\text{Parents}(X_i)|}`]],'Koller & Friedman');
N('ve','ai','Variable elimination',['bn'],'Exact inference by summing out hidden variables one at a time.','Cost is exponential in the largest intermediate factor, so elimination order matters.',[
['Query',R`P(Q\mid e)\propto\sum_{h}\prod_jf_j`],
['Eliminate x',R`f_{\text{new}}=\sum_x\prod_{f\ni x}f`]]);
N('sampling','ai','Approximate inference by sampling',['bn','stats'],'Rejection sampling, likelihood weighting and Gibbs sampling (MCMC).','Rejection wastes samples when evidence is rare; likelihood weighting fixes evidence; Gibbs mixes slowly on strong correlations.',[
['Likelihood weight',R`w=\prod_{e_i\in E}P(e_i\mid\text{Parents}(E_i))`],
['Gibbs step',R`X_i\sim P(X_i\mid\text{Markov blanket}(X_i))`]]);
N('hmm','ai','Hidden Markov models',['bn'],'A hidden state chain that emits observations.','Forward for likelihood, Viterbi for the best path, Baum–Welch (EM) to learn parameters.',[
['Forward',R`\alpha_t(j)=\Big[\sum_i\alpha_{t-1}(i)a_{ij}\Big]b_j(o_t)`],
['Viterbi',R`\delta_t(j)=\max_i\delta_{t-1}(i)a_{ij}\,b_j(o_t)`]],'Rabiner 1989');
N('crf','ai','Conditional random fields',['hmm','logreg'],'Discriminative sequence labelling with features over neighbouring labels.','Still used as an output layer on top of encoders for NER.',[
['Model',R`p(y\mid x)=\frac1{Z(x)}\exp\Big(\sum_t\sum_k\lambda_kf_k(y_{t-1},y_t,x,t)\Big)`],
['Gradient',R`\frac{\partial\log p}{\partial\lambda_k}=\text{observed }f_k-\mathbb E_{p(y\mid x)}[f_k]`]],'Lafferty et al. 2001');
N('kalman','ai','Kalman filter',['bn','linalg'],'Optimal state estimation for linear-Gaussian systems.','Object tracking, sensor fusion. EKF and UKF handle nonlinear dynamics.',[
['Predict',R`\hat x^-=F\hat x+Bu,\quad P^-=FPF^\top+Q`],
['Update',R`K=P^-H^\top(HP^-H^\top+R)^{-1},\ \hat x=\hat x^-+K(z-H\hat x^-),\ P=(I-KH)P^-`]],'Kalman 1960');
N('mcts','ai','Monte Carlo tree search',['minimax','mdp'],'Select, expand, simulate, back up, guided by an upper confidence bound.','AlphaZero replaces random rollouts with a value network and adds a policy prior.',[
['UCT',R`a=\arg\max_a\ \frac{Q(s,a)}{N(s,a)}+c\sqrt{\frac{\ln N(s)}{N(s,a)}}`],
['PUCT (AlphaZero)',R`a=\arg\max_a\ Q(s,a)+c\,P(s,a)\frac{\sqrt{N(s)}}{1+N(s,a)}`]],'Kocsis & Szepesvári 2006; Silver et al. 2017');

/* ---------- deep learning additions ---------- */
N('unet','dl','U-Net & segmentation',['cnn','l-dice'],'Encoder–decoder with skip connections that copy fine detail to the decoder.','Medical and satellite segmentation; also the denoiser in many diffusion models.',[
['Loss',R`L=\text{CE}+\lambda\,L_{\text{Dice}}`]],'Ronneberger et al. 2015');
N('detect','dl','Object detection (YOLO, R-CNN)',['cnn','l-focal'],'Predict boxes and classes; one-stage (YOLO) or two-stage (R-CNN) designs.','Report mAP@0.5:0.95. Tune NMS IoU and confidence thresholds per use case.',[
['IoU',R`\operatorname{IoU}=\frac{|A\cap B|}{|A\cup B|}`],
['Loss',R`L=\lambda_{\text{box}}L_{\text{IoU}}+\lambda_{\text{obj}}L_{\text{obj}}+\lambda_{\text{cls}}L_{\text{cls}}`]],'Redmon et al. 2015; Ren et al. 2015; Ultralytics');
N('selfsup','dl','Self-supervised learning',['l-infonce','cnn','o-ema'],'Learn features without labels: contrastive (SimCLR), self-distillation (BYOL, DINO), masking (MAE).','DINOv2 features are a strong frozen backbone for small labelled datasets.',[
['DINO',R`L=-\sum P_t(x)\log P_s(x'),\quad\theta_t\leftarrow\lambda\theta_t+(1-\lambda)\theta_s`],
['MAE',R`L=\lVert x_{\text{masked}}-\hat x_{\text{masked}}\rVert^2\ \ (75\%\text{ of patches masked})`]],'Chen et al. 2020; Caron et al. 2021; He et al. 2021');
N('seq2seq','dl','Seq2seq with attention',['lstm','attn'],'An encoder reads the source; a decoder writes the target while attending to encoder states.','The bridge from RNNs to transformers. Teacher forcing in training, beam search at inference.',[
['Context',R`c_t=\sum_i\alpha_{ti}h_i,\quad\alpha_{t\cdot}=\operatorname{softmax}\big(\operatorname{score}(s_{t-1},h_\cdot)\big)`]],'Sutskever et al. 2014; Bahdanau et al. 2014');

/* ---------- RL additions ---------- */
N('bandit','rl','Multi-armed bandits',['prob'],'Balance exploring arms against exploiting the best one so far.','Adaptive A/B tests and recommendation. Thompson sampling is simple and strong.',[
['UCB1',R`a_t=\arg\max_a\ \bar x_a+\sqrt{\frac{2\ln t}{n_a}}`],
['Thompson',R`\theta_a\sim\text{Beta}(\alpha_a,\beta_a),\ a_t=\arg\max_a\theta_a`],
['Regret',R`R_T=T\mu^*-\sum_{t=1}^T\mu_{a_t}`]]);
N('sarsa','rl','SARSA',['mdp'],'On-policy TD control: learn the value of the policy actually followed.','Safer than Q-learning when exploration is costly (cliff-walking).',[
['Update',R`Q(s,a)\leftarrow Q(s,a)+\alpha\big[r+\gamma Q(s',a')-Q(s,a)\big]`]]);
N('ddpg','rl','DDPG & TD3',['ac','dqn'],'Deterministic actor-critic for continuous actions.','TD3 fixes DDPG\'s overestimation with twin critics, delayed actor updates and target smoothing.',[
['Policy gradient',R`\nabla_\theta J=\mathbb E\big[\nabla_aQ(s,a)\big|_{a=\mu_\theta(s)}\nabla_\theta\mu_\theta(s)\big]`],
['TD3 target',R`y=r+\gamma\min_{j=1,2}Q_j(s',\mu'(s')+\epsilon)`]],'Lillicrap et al. 2015; Fujimoto et al. 2018');
N('sac','rl','Soft actor-critic',['ac'],'Maximise reward plus policy entropy for robust exploration.','A strong default for continuous control; tune α automatically.',[
['Objective',R`J(\pi)=\mathbb E\Big[\sum_tr_t+\alpha\mathcal H(\pi(\cdot\mid s_t))\Big]`],
['Soft target',R`y=r+\gamma\Big(\min_jQ_j(s',\tilde a')-\alpha\log\pi(\tilde a'\mid s')\Big)`]],'Haarnoja et al. 2018');

/* ---------- alignment addition ---------- */
N('cai','train','Constitutional AI & RLAIF',['rlhf','rm'],'Use written principles and AI feedback in place of most human preference labels.','Supervised stage: critique and revise against principles, then fine-tune. RL stage: AI-labelled preferences train the reward model.',[
['Pipeline',R`\text{response}\to\text{critique}\to\text{revision}\to\text{SFT}\to\text{AI preferences}\to\text{RM}\to\text{RL}`]],'Bai et al. 2022');

/* ---------- paths ---------- */
const P=id=>A.P.find(p=>p.id===id);
P('gate').s=['linalg','eig','calc','prob','mle','stats','info','convex','usearch','astar','minimax','logic','fol','bn','ve','sampling','lin','ridge','lasso','poly','logreg','softmax','svm','ksvm','nb','lda','knn','tree','rf','bag','ada','gbm','km','hier','gmm','pca','metrics','cv','mlp'];
P('res').s.splice(P('res').s.indexOf('o-adamw')+1,0,'o-lion','o-muon');
A.P.push({id:'optim',n:'Optimisation deep dive',s:['calc','matcalc','convex','o-gd','o-linesearch','o-sgd','o-mom','o-nag','o-adagrad','o-rms','o-adadelta','o-adam','o-adamax','o-nadam','o-amsgrad','o-radam','o-adamw','lrsched','clip','o-lion','o-lars','o-lamb','o-adafactor','o-newton','o-lbfgs','o-cg','o-natgrad','o-shampoo','o-muon','o-sam','o-svrg','o-prox','o-ema','o-lookahead']});
}
{
const A=window.ATLAS;
A.N.forEach(n=>{if(n.id.startsWith('l-'))n.d='loss'});
const i=A.D.findIndex(d=>d[0]==='opt');A.D[i]=['opt','Optimisers & GD variants','#a7f3d0'];
A.D.splice(i,0,['loss','Loss functions','#67e8f9']);
}
