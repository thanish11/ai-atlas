/* AI Atlas data, part 1: domains, math, losses & optimisers, classical ML */
window.ATLAS={D:[],N:[],P:[]};
{
const A=window.ATLAS,R=String.raw;
const N=(id,d,n,r,w,t,e,k)=>A.N.push({id,d,n,r:r||[],w:w||'',t:t||'',e:e||[],k:k||''});
A.D=[
['math','Math foundations','#a5b4fc'],
['opt','Losses & optimisation','#67e8f9'],
['ml','Classical ML','#2dd4bf'],
['dl','Deep learning','#60a5fa'],
['llm','LLM architecture','#f7e463'],
['train','Training & alignment','#fbbf24'],
['inf','Inference & serving','#fb923c'],
['rag','Retrieval & RAG','#f472b6'],
['agent','Agents & LLM apps','#f05a4a'],
['gen','Generative & multimodal','#c084fc'],
['rl','Reinforcement learning','#a3e635'],
['ops','MLOps & production','#94a3b8'],
['res','Research methods','#e2e8f0']];

/* ---------- math ---------- */
N('linalg','math','Linear algebra',[],'Vectors, matrices, rank, inner products and norms: the language every model is written in.','Track shapes on every line of code. Most bugs in model code are shape or broadcasting bugs.',[
['Inner product',R`a^\top b=\sum_i a_ib_i=\lVert a\rVert\,\lVert b\rVert\cos\theta`],
['Norms',R`\lVert x\rVert_1=\sum_i|x_i|,\quad \lVert x\rVert_2=\sqrt{\textstyle\sum_i x_i^2}`],
['Rank',R`\operatorname{rank}(A)=\dim\operatorname{col}(A)\le\min(m,n)`]],'Strang, Linear Algebra; 3Blue1Brown');
N('eig','math','Eigendecomposition & SVD',['linalg'],'Factorisations that expose the directions a matrix stretches.','Behind PCA, low-rank adaptation (LoRA), condition numbers and spectral norms.',[
['Eigen',R`Av=\lambda v,\qquad A=Q\Lambda Q^\top\ \text{(symmetric)}`],
['SVD',R`X=U\Sigma V^\top`],
['Best rank-k (Eckart–Young)',R`X_k=U_k\Sigma_kV_k^\top=\arg\min_{\operatorname{rank}(B)\le k}\lVert X-B\rVert_F`]]);
N('calc','math','Calculus & chain rule',[],'Derivatives, partial derivatives and the chain rule that backprop is built on.','Taylor expansion explains why gradient descent works and why Newton uses the Hessian.',[
['Chain rule',R`\frac{\partial L}{\partial x}=\frac{\partial L}{\partial y}\frac{\partial y}{\partial x}`],
['Taylor (2nd order)',R`f(x+\Delta)\approx f(x)+\nabla f^\top\Delta+\tfrac12\Delta^\top H\Delta`]]);
N('matcalc','math','Matrix calculus',['linalg','calc'],'Gradients of scalar losses with respect to vectors and matrices.','Check every gradient\'s shape equals its parameter\'s shape.',[
['Linear',R`\nabla_x(a^\top x)=a`],
['Quadratic',R`\nabla_x(x^\top Ax)=(A+A^\top)x`],
['Least squares',R`\nabla_w\lVert Xw-y\rVert^2=2X^\top(Xw-y)`],
['Dense layer',R`\frac{\partial L}{\partial W}=\frac{\partial L}{\partial(Wx)}\,x^\top`],
['Log-sum-exp',R`\nabla_z\log\textstyle\sum_k e^{z_k}=\operatorname{softmax}(z)`]],'The Matrix Cookbook');
N('prob','math','Probability & Bayes',[],'Random variables, expectation, variance, common distributions and Bayes\' rule.','Most losses are negative log-likelihoods of some distribution.',[
['Bayes',R`p(\theta\mid D)=\frac{p(D\mid\theta)\,p(\theta)}{p(D)}`],
['Variance',R`\operatorname{Var}[X]=\mathbb E[X^2]-\mathbb E[X]^2`],
['Gaussian',R`\mathcal N(x\mid\mu,\sigma^2)=\frac1{\sqrt{2\pi\sigma^2}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}`]]);
N('mle','math','MLE & MAP',['prob','calc'],'Fit parameters by maximising the likelihood, optionally times a prior.','A Gaussian prior gives L2 regularisation. A Laplace prior gives L1.',[
['MLE',R`\hat\theta_{\text{MLE}}=\arg\max_\theta\sum_i\log p(x_i\mid\theta)`],
['MAP',R`\hat\theta_{\text{MAP}}=\arg\max_\theta\sum_i\log p(x_i\mid\theta)+\log p(\theta)`]]);
N('info','math','Information theory',['prob'],'Entropy, cross-entropy, KL divergence and mutual information.','Cross-entropy loss minimises KL to the data distribution. Perplexity is exp(cross-entropy).',[
['Entropy',R`H(p)=-\sum_x p(x)\log p(x)`],
['Cross-entropy',R`H(p,q)=H(p)+D_{KL}(p\Vert q)`],
['Mutual information',R`I(X;Y)=H(X)-H(X\mid Y)`]]);
N('convex','math','Convex optimisation & KKT',['calc','linalg'],'Convex problems have one global optimum; constraints are handled with Lagrange multipliers.','Explains why linear and logistic regression and SVMs train reliably while neural nets do not.',[
['Convexity',R`f(\theta x+(1-\theta)y)\le\theta f(x)+(1-\theta)f(y)`],
['Lagrangian',R`\mathcal L=f(x)+\sum_i\lambda_ig_i(x)+\sum_j\nu_jh_j(x)`],
['KKT',R`\nabla_x\mathcal L=0,\ g_i\le0,\ \lambda_i\ge0,\ \lambda_ig_i=0`]],'Boyd & Vandenberghe, Convex Optimization');
N('stats','math','Statistics & estimation',['prob'],'Bias, variance, standard error, confidence intervals and hypothesis tests.','Every eval number needs an error bar before you compare two models.',[
['Bias–variance',R`\mathbb E[(y-\hat f)^2]=\text{Bias}^2+\text{Var}+\sigma^2`],
['Standard error',R`\operatorname{SE}(\bar x)=\sigma/\sqrt n`]]);
N('numerics','math','Numerical stability & floats',['calc'],'How floating-point formats and overflow shape model code.','Compute softmax and losses with log-sum-exp, keep reductions in fp32, prefer bf16 over fp16 for training.',[
['Log-sum-exp',R`\log\sum_i e^{z_i}=m+\log\sum_i e^{z_i-m},\ m=\max_iz_i`],
['Formats',R`\text{fp32: 8e/23m}\quad\text{bf16: 8e/7m}\quad\text{fp16: 5e/10m (max 65504)}`]]);

/* ---------- losses ---------- */
const L=(id,n,r,f,d,t)=>N('l-'+id,'opt',n,r,'',t,[['Definition',f],['Derivative',d]]);
L('mse','Squared error (MSE)',['mle'],R`L=\tfrac12(\hat y-y)^2,\quad J=\tfrac1{2m}\lVert Xw-y\rVert^2`,R`\frac{\partial L}{\partial\hat y}=\hat y-y`,'Gaussian noise assumption. Sensitive to outliers because errors are squared.');
L('mae','Absolute error (MAE)',['mle'],R`L=|\hat y-y|`,R`\frac{\partial L}{\partial\hat y}=\operatorname{sign}(\hat y-y)`,'Laplace noise; predicts the median. Not differentiable at 0, so use a subgradient.');
L('huber','Huber',['l-mse','l-mae'],R`L_\delta(r)=\begin{cases}\tfrac12r^2&|r|\le\delta\\\delta(|r|-\tfrac12\delta)&|r|>\delta\end{cases}`,R`\frac{\partial L}{\partial r}=\begin{cases}r&|r|\le\delta\\\delta\operatorname{sign}(r)&|r|>\delta\end{cases}`,'Quadratic near zero, linear in the tails, so the gradient is capped at ±δ. DQN uses it as smooth L1.');
L('bce','Binary cross-entropy',['mle','info'],R`L=-\big[y\log p+(1-y)\log(1-p)\big],\ p=\sigma(z)`,R`\frac{\partial L}{\partial p}=\frac{p-y}{p(1-p)},\qquad\frac{\partial L}{\partial z}=p-y`,'Negative log-likelihood of a Bernoulli. Sigmoid and BCE cancel into p − y. Use the fused with-logits version for stability.');
L('ce','Categorical cross-entropy',['mle','info'],R`L=-\sum_ky_k\log p_k,\quad p=\operatorname{softmax}(z)`,R`\frac{\partial L}{\partial z}=p-y`,'Softmax Jacobian diag(p) − ppᵀ times −y/p collapses to p − y. The loss of every language model.');
L('hinge','Hinge',['convex'],R`L=\max(0,1-yf(x)),\ y\in\{-1,1\}`,R`\frac{\partial L}{\partial f}=\begin{cases}-y&yf\lt 1\\0&\text{otherwise}\end{cases}`,'Zero once a point clears the margin, which is why only support vectors matter.');
L('perc','Perceptron loss',[],R`L=\max(0,-y\,w^\top x)`,R`\frac{\partial L}{\partial w}=\begin{cases}-yx&yw^\top x\le0\\0&\text{otherwise}\end{cases}`,'Hinge with the margin set to 0. Only misclassified points push.');
L('exp','Exponential',[],R`L=e^{-yF(x)}`,R`\frac{\partial L}{\partial F}=-y\,e^{-yF(x)}`,'AdaBoost minimises this stagewise. Grows fast on wrong points, so it is sensitive to label noise.');
L('imp','Impurity (Gini / entropy)',['info'],R`G=1-\sum_kp_k^2,\qquad H=-\sum_kp_k\log_2p_k`,R`\text{Gain}=I(\text{parent})-\sum_c\tfrac{N_c}{N}I(c)\ \ \text{(no gradient)}`,'Trees search every split and keep the one with the largest impurity drop.');
L('sse','Within-cluster SSE',['linalg'],R`J=\sum_i\lVert x_i-\mu_{c_i}\rVert^2`,R`\frac{\partial J}{\partial\mu_k}=-2\sum_{i:c_i=k}(x_i-\mu_k)=0\Rightarrow\mu_k=\bar x_k`,'Setting the gradient to zero gives the centroid update.');
L('nll','Negative log-likelihood',['mle'],R`J(\theta)=-\sum_i\log p(x_i\mid\theta)`,R`\nabla_\theta J=-\sum_i\nabla_\theta\log p(x_i\mid\theta)`,'MSE, BCE and CE are all NLL under different noise models.');
L('kl','KL divergence',['info'],R`D_{KL}(P\Vert Q)=\sum_xP(x)\log\frac{P(x)}{Q(x)}`,R`\frac{\partial D_{KL}}{\partial Q(x)}=-\frac{P(x)}{Q(x)}`,'Not symmetric, always ≥ 0. Forward KL is mode-covering, reverse KL is mode-seeking.');
L('adv','Adversarial (minimax)',['l-bce'],R`\min_G\max_D\ \mathbb E_x[\log D(x)]+\mathbb E_z[\log(1-D(G(z)))]`,R`\nabla_{\theta_G}\big(-\log D(G(z))\big)\ \text{(non-saturating)}`,'At the optimal discriminator the objective equals 2·JS(p_data‖p_G) − log 4.');
L('td','TD error',['l-mse','mdp'],R`L=\tfrac12\big(r+\gamma\max_{a'}Q(s',a';\theta^-)-Q(s,a;\theta)\big)^2`,R`\nabla_\theta L=-\delta\,\nabla_\theta Q(s,a;\theta)`,'The target uses a frozen copy θ⁻ and is treated as a constant (semi-gradient).');
L('pg','Policy-gradient objective',['mdp','calc'],R`J(\theta)=\mathbb E_{\tau\sim\pi_\theta}\Big[\sum_t\gamma^tr_t\Big]`,R`\nabla_\theta J=\mathbb E\Big[\sum_t\nabla_\theta\log\pi_\theta(a_t\mid s_t)(G_t-b(s_t))\Big]`,'Log-derivative trick. A baseline b lowers variance without adding bias.');

/* ---------- optimisers ---------- */
const O=(id,n,r,u,t)=>N('o-'+id,'opt',n,r,'',t,[['Update rule',u]]);
O('closed','Closed form / counting',['linalg','matcalc'],R`\nabla J=0\ \text{solved analytically, e.g. }w=(X^\top X)^{-1}X^\top y`,'No learning rate. The normal equation costs O(d³). Also covers eigendecomposition (PCA) and MLE counts (Naive Bayes, LDA).');
O('gd','Batch gradient descent',['calc'],R`\theta\leftarrow\theta-\eta\nabla_\theta J(\theta)`,'Uses all m samples per step. Converges on smooth convex J when η < 2/L, where L is the gradient Lipschitz constant.');
O('sgd','SGD / mini-batch',['o-gd'],R`\theta\leftarrow\theta-\eta\frac1{|B|}\sum_{i\in B}\nabla_\theta L_i(\theta)`,'Noisy but cheap; the noise helps escape saddles. Decay η for convergence.');
O('mom','Momentum',['o-sgd'],R`v\leftarrow\beta v+\nabla J,\qquad\theta\leftarrow\theta-\eta v`,'β ≈ 0.9. Builds speed along consistent directions and damps zig-zag in ravines.');
O('nag','Nesterov momentum',['o-mom'],R`v\leftarrow\beta v+\nabla J(\theta-\eta\beta v),\qquad\theta\leftarrow\theta-\eta v`,'Gradient at the look-ahead point. O(1/t²) on smooth convex problems.');
O('adagrad','AdaGrad',['o-sgd'],R`G\leftarrow G+g\odot g,\qquad\theta\leftarrow\theta-\frac{\eta}{\sqrt G+\epsilon}\odot g`,'Per-parameter rates, good for sparse features. G only grows, so the effective rate keeps shrinking.');
O('rms','RMSProp',['o-adagrad'],R`s\leftarrow\rho s+(1-\rho)g\odot g,\qquad\theta\leftarrow\theta-\frac{\eta}{\sqrt s+\epsilon}\odot g`,'ρ ≈ 0.9. An exponential average fixes AdaGrad\'s shrinking rate.');
O('adam','Adam',['o-mom','o-rms'],R`\begin{aligned}m&\leftarrow\beta_1m+(1-\beta_1)g,\quad v\leftarrow\beta_2v+(1-\beta_2)g^2\\\hat m&=\tfrac{m}{1-\beta_1^t},\ \hat v=\tfrac{v}{1-\beta_2^t},\quad\theta\leftarrow\theta-\eta\tfrac{\hat m}{\sqrt{\hat v}+\epsilon}\end{aligned}`,'Defaults β₁ = 0.9, β₂ = 0.999, ε = 1e−8. Bias correction matters in the first steps.');
O('adamw','AdamW',['o-adam','reg'],R`\theta\leftarrow\theta-\eta\Big(\frac{\hat m}{\sqrt{\hat v}+\epsilon}+\lambda\theta\Big)`,'Decoupled weight decay. In plain Adam an L2 term is rescaled by 1/√v, so it is not true decay. The default for transformers.');
O('newton','Newton / IRLS',['calc','matcalc'],R`\theta\leftarrow\theta-H^{-1}\nabla J,\quad H_{\text{logreg}}=X^\top SX,\ S=\operatorname{diag}(p_i(1-p_i))`,'Quadratic convergence near the optimum at O(d³) per step. XGBoost uses the second-order idea per leaf.');
O('cd','Coordinate descent',['o-gd'],R`w_j\leftarrow\frac{S_\lambda(\rho_j)}{z_j},\quad S_\lambda(a)=\operatorname{sign}(a)\max(|a|-\lambda,0)`,'One weight at a time. Soft-thresholding sets weights exactly to zero, which is why Lasso is sparse.');
O('em','EM / alternating',['mle'],R`\text{E: }q(z)=p(z\mid x,\theta^{(t)}),\quad\text{M: }\theta^{(t+1)}=\arg\max_\theta\mathbb E_q[\log p(x,z\mid\theta)]`,'Never decreases the likelihood; converges to a local optimum, so initialisation matters.');
O('greedy','Greedy split search',[],R`(j^*,t^*)=\arg\max_{j,t}\ \text{Gain}(j,t)`,'Exhaustive over features and thresholds per node. Stop with max depth, min samples or pruning.');
O('boost','Functional gradient (boosting)',['o-gd'],R`r_i=-\frac{\partial L(y_i,F(x_i))}{\partial F(x_i)},\quad F_m=F_{m-1}+\nu h_m,\ h_m\approx r`,'Gradient descent in function space: each new tree fits the negative gradient. ν is the shrinkage.');
O('smo','QP / SMO',['convex'],R`\max_\alpha\sum_i\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_jy_iy_jK(x_i,x_j)\ \text{s.t. }0\le\alpha_i\le C,\ \sum_i\alpha_iy_i=0`,'SMO updates two α at a time analytically, keeping the equality constraint satisfied.');
N('lrsched','opt','Learning-rate schedules',['o-sgd'],'How η changes during training: warmup, step, cosine, warmup-stable-decay.','Warmup is close to mandatory for Adam on transformers; most LLM runs use warmup then cosine or WSD decay.',[
['Linear warmup',R`\eta_t=\eta_{\max}\,t/T_w,\ t\le T_w`],
['Cosine decay',R`\eta_t=\eta_{\min}+\tfrac12(\eta_{\max}-\eta_{\min})\big(1+\cos(\pi t/T)\big)`]]);
N('reg','opt','Regularisation',['mle'],'Penalties and tricks that trade a little training fit for better generalisation.','Start with weight decay and early stopping. Dropout matters more for small data than for large pretraining runs.',[
['L2 / weight decay',R`J+\tfrac\lambda2\lVert w\rVert^2\ \Rightarrow\ \nabla\mathrel{+}=\lambda w`],
['L1',R`J+\lambda\lVert w\rVert_1\ \Rightarrow\ \partial\mathrel{+}=\lambda\operatorname{sign}(w)`],
['Dropout',R`\tilde a=\frac{m\odot a}{1-p},\ m\sim\text{Bernoulli}(1-p)`]]);
N('clip','opt','Gradient clipping',['o-sgd'],'Rescale the gradient when its norm is too large.','Standard for RNNs and LLMs (often c = 1.0). Log the pre-clip norm: spikes warn of instability.',[
['Clip by global norm',R`g\leftarrow g\cdot\min\Big(1,\frac{c}{\lVert g\rVert}\Big)`]]);

/* ---------- classical ML ---------- */
const M=(id,n,r,m,j,g,u,t,w)=>N(id,'ml',n,r,w||'',t,[['Model',m],['Loss / objective',j],['Gradient',g],['Update / solution',u]]);
M('lin','Linear regression',['l-mse','o-closed','o-gd','matcalc'],R`\hat y=w^\top x+b`,R`J(w)=\tfrac1{2m}\lVert Xw-y\rVert^2`,R`\nabla_wJ=\tfrac1mX^\top(Xw-y)`,R`w=(X^\top X)^{-1}X^\top y\ \ \text{or}\ \ w\leftarrow w-\eta\nabla_wJ`,'Convex with a unique optimum when XᵀX is invertible. Assumes linearity and Gaussian noise.');
M('ridge','Ridge (L2)',['lin','reg'],R`\hat y=w^\top x`,R`J=\tfrac1{2m}\lVert Xw-y\rVert^2+\tfrac\lambda2\lVert w\rVert_2^2`,R`\nabla_wJ=\tfrac1mX^\top(Xw-y)+\lambda w`,R`w=(X^\top X+m\lambda I)^{-1}X^\top y`,'Always invertible for λ > 0. Shrinks weights but never to exactly 0. MAP with a Gaussian prior.');
M('lasso','Lasso (L1)',['lin','reg','o-cd'],R`\hat y=w^\top x`,R`J=\tfrac1{2m}\lVert Xw-y\rVert^2+\lambda\lVert w\rVert_1`,R`\partial_wJ=\tfrac1mX^\top(Xw-y)+\lambda\operatorname{sign}(w)\ \ ([-1,1]\text{ at }0)`,R`w_j\leftarrow S_\lambda(\rho_j)/z_j,\ \rho_j=\tfrac1m\sum_ix_{ij}(y_i-\hat y_i^{(-j)}),\ z_j=\tfrac1m\sum_ix_{ij}^2`,'Sparse weights (feature selection). Elastic net mixes L1 and L2 to keep correlated features together.');
M('perc','Perceptron',['l-perc','o-sgd'],R`\hat y=\operatorname{sign}(w^\top x+b)`,R`J=\sum_i\max(0,-y_iw^\top x_i)`,R`\nabla_wL_i=-y_ix_i\ \text{if misclassified, else }0`,R`w\leftarrow w+\eta y_ix_i\ \text{on each mistake}`,'At most (R/γ)² mistakes on separable data with margin γ; never converges otherwise.');
M('logreg','Logistic regression',['l-bce','o-gd','o-newton'],R`p=\sigma(w^\top x+b)=\frac1{1+e^{-(w^\top x+b)}}`,R`J=-\tfrac1m\sum_i\big[y_i\log p_i+(1-y_i)\log(1-p_i)\big]`,R`\nabla_wJ=\tfrac1mX^\top(p-y),\quad\nabla_bJ=\tfrac1m\sum_i(p_i-y_i)`,R`w\leftarrow w-\eta\nabla_wJ\ \ \text{or Newton with }H=\tfrac1mX^\top SX`,'Convex. Same gradient form as linear regression with p for ŷ. Weights diverge on separable data without regularisation.');
M('softmax','Softmax regression',['logreg','l-ce'],R`p_k=\frac{e^{w_k^\top x}}{\sum_je^{w_j^\top x}}`,R`J=-\tfrac1m\sum_i\sum_ky_{ik}\log p_{ik}`,R`\nabla_WJ=\tfrac1m(P-Y)^\top X\quad(K\times d)`,R`W\leftarrow W-\eta\nabla_WJ`,'Multiclass logistic regression. Subtract max(z) before exponentiating.');
M('svm','Linear SVM',['l-hinge','o-sgd','convex'],R`f(x)=w^\top x+b`,R`J=\tfrac\lambda2\lVert w\rVert^2+\tfrac1m\sum_i\max(0,1-y_if(x_i))`,R`\partial_wJ=\lambda w-\tfrac1m\sum_{i:\,y_if(x_i)\lt 1}y_ix_i`,R`w\leftarrow w-\eta\,\partial_wJ\ \ \text{(Pegasos)}`,'Maximises the margin 2/‖w‖. Primal form with C = 1/(λm).');
M('ksvm','Kernel SVM',['svm','o-smo'],R`f(x)=\sum_i\alpha_iy_iK(x_i,x)+b`,R`\max_\alpha\sum_i\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_jy_iy_jK(x_i,x_j)`,R`\frac{\partial}{\partial\alpha_i}=1-y_i\sum_j\alpha_jy_jK(x_i,x_j)`,R`\text{SMO on pairs }(\alpha_i,\alpha_j),\ 0\le\alpha\le C`,'RBF K = exp(−γ‖x − x′‖²), polynomial (xᵀx′ + c)ᵈ. Points with α > 0 are support vectors.');
M('lda','LDA (Fisher)',['l-nll','o-closed','eig'],R`x\mid c\sim\mathcal N(\mu_c,\Sigma)\ \text{(shared }\Sigma)`,R`\max_wJ(w)=\frac{w^\top S_Bw}{w^\top S_Ww}`,R`\nabla_wJ=0\Rightarrow S_Bw=\lambda S_Ww`,R`w\propto S_W^{-1}(\mu_1-\mu_0)`,'Linear boundary; QDA allows one Σ per class. Also reduces to at most K − 1 dimensions.');
M('nb','Naive Bayes',['l-nll','o-closed'],R`\hat y=\arg\max_c\ \log P(c)+\sum_j\log P(x_j\mid c)`,R`-\sum_i\log P(y_i)\prod_jP(x_{ij}\mid y_i)`,R`\text{MLE in closed form (counts)}`,R`P(x_j=v\mid c)=\frac{N_{c,v}+\alpha}{N_c+\alpha V}\ \ \text{(Laplace smoothing)}`,'Assumes features are independent given the class. Strong baseline for text.');
M('knn','k-nearest neighbours',['linalg'],R`\hat y=\operatorname{mode}\{y_i:i\in N_k(x)\}\ \text{or the mean}`,R`\text{No training objective (lazy learner)}`,R`\text{None}`,R`d(x,x')=\Big(\sum_j|x_j-x'_j|^p\Big)^{1/p}`,'Prediction costs O(md). Small k: high variance; large k: high bias. Scale features first.');
M('tree','Decision tree (CART)',['l-imp','o-greedy'],R`\hat y(x)=\text{value of the leaf }x\text{ lands in}`,R`\text{Gain}=I(S)-\tfrac{|S_L|}{|S|}I(S_L)-\tfrac{|S_R|}{|S|}I(S_R)`,R`\text{No gradient: piecewise constant}`,R`\text{Grow by best split, prune by }R_\alpha(T)=R(T)+\alpha|T|`,'Gini or entropy for classification, variance for regression. High variance on its own.');
M('rf','Random forest',['tree','stats'],R`\hat y=\tfrac1B\sum_{b=1}^BT_b(x)`,R`\text{Each tree: impurity on a bootstrap sample, }\sqrt d\text{ features per split}`,R`\operatorname{Var}=\rho\sigma^2+\tfrac{1-\rho}{B}\sigma^2`,R`\text{Bagging + feature subsampling (lowers }\rho)`,'Reduces variance. Out-of-bag error comes free (about 36.8% of rows are left out of each tree).');
M('ada','AdaBoost',['l-exp','o-boost','tree'],R`F(x)=\sum_t\alpha_th_t(x)`,R`J=\sum_ie^{-y_iF(x_i)}`,R`\alpha_t=\tfrac12\ln\frac{1-\epsilon_t}{\epsilon_t}`,R`w_i\leftarrow w_ie^{-\alpha_ty_ih_t(x_i)},\ \text{then normalise}`,'Stagewise minimisation of exponential loss; misclassified points gain weight.');
M('gbm','Gradient boosting',['o-boost','tree','l-mse','l-bce'],R`F_M(x)=F_0+\nu\sum_{m=1}^Mh_m(x)`,R`J=\sum_iL(y_i,F(x_i))`,R`r_{im}=-\frac{\partial L}{\partial F(x_i)}\Big|_{F_{m-1}}\ \ (\text{MSE: }r=y-F)`,R`h_m\leftarrow\text{tree fit to }r,\quad F_m=F_{m-1}+\nu h_m`,'Any differentiable loss. Small ν (0.01–0.1) with more trees generalises better.');
M('xgb','XGBoost / LightGBM / CatBoost',['gbm','o-newton'],R`\text{Additive trees with leaf weights }w_j`,R`\tilde J=\sum_i\big[g_if(x_i)+\tfrac12h_if(x_i)^2\big]+\gamma T+\tfrac\lambda2\sum_jw_j^2`,R`g_i=\partial_FL,\ h_i=\partial_F^2L,\quad w_j^*=-\frac{G_j}{H_j+\lambda}`,R`\text{Gain}=\tfrac12\Big[\tfrac{G_L^2}{H_L+\lambda}+\tfrac{G_R^2}{H_R+\lambda}-\tfrac{(G_L+G_R)^2}{H_L+H_R+\lambda}\Big]-\gamma`,'Second-order Taylor expansion of the loss. Still the default for tabular data.');
M('km','k-means',['l-sse','o-em'],R`c_i=\arg\min_k\lVert x_i-\mu_k\rVert^2`,R`J=\sum_i\lVert x_i-\mu_{c_i}\rVert^2`,R`\partial J/\partial\mu_k=0\Rightarrow\mu_k=\tfrac1{|C_k|}\sum_{i\in C_k}x_i`,R`\text{Assign}\to\text{update means}\to\text{repeat}`,'J drops every iteration to a local minimum. Use k-means++ and the elbow or silhouette for k.');
M('gmm','Gaussian mixture (EM)',['l-nll','o-em'],R`p(x)=\sum_k\pi_k\mathcal N(x\mid\mu_k,\Sigma_k)`,R`\log L=\sum_i\log\sum_k\pi_k\mathcal N(x_i\mid\mu_k,\Sigma_k)`,R`\gamma_{ik}=\frac{\pi_k\mathcal N(x_i\mid\mu_k,\Sigma_k)}{\sum_j\pi_j\mathcal N(x_i\mid\mu_j,\Sigma_j)}`,R`N_k=\sum_i\gamma_{ik},\ \mu_k=\tfrac1{N_k}\sum_i\gamma_{ik}x_i,\ \pi_k=\tfrac{N_k}N`,'Soft k-means. k-means is the limit Σ = σ²I with σ → 0.');
M('pca','PCA',['eig','o-closed'],R`z=W^\top(x-\bar x),\ W\in\mathbb R^{d\times k}`,R`\max_{\lVert w\rVert=1}w^\top Sw\ \equiv\ \min\lVert X-XWW^\top\rVert_F^2`,R`\nabla\big(w^\top Sw-\lambda(w^\top w-1)\big)=0\Rightarrow Sw=\lambda w`,R`W=\text{top-}k\text{ eigenvectors of }S=\tfrac1mX^\top X`,'Variance explained by component i is λᵢ/Σλ. Centre (and usually scale) first.');
M('hier','Hierarchical clustering',['l-sse','o-greedy'],R`\text{Merge the closest pair of clusters until one remains}`,R`\text{Ward: merge that least increases }\textstyle\sum\lVert x-\mu\rVert^2`,R`\text{No gradient}`,R`\text{Single: }\min d,\ \text{complete: }\max d,\ \text{average: mean }d`,'Produces a dendrogram; cut it at a height to get clusters.');
M('dbscan','DBSCAN',['knn'],R`\text{Core point: }|N_\varepsilon(x)|\ge\text{minPts}`,R`\text{No objective: density reachability}`,R`\text{None}`,R`\text{Expand clusters from core points, the rest is noise}`,'Arbitrary shapes and outlier detection. Struggles when densities differ (HDBSCAN fixes that).');
M('tsne','t-SNE / UMAP',['l-kl','o-mom'],R`q_{ij}=\frac{(1+\lVert y_i-y_j\rVert^2)^{-1}}{\sum_{k\ne l}(1+\lVert y_k-y_l\rVert^2)^{-1}}`,R`C=KL(P\Vert Q)=\sum_{i\ne j}p_{ij}\log\frac{p_{ij}}{q_{ij}}`,R`\frac{\partial C}{\partial y_i}=4\sum_j(p_{ij}-q_{ij})(y_i-y_j)(1+\lVert y_i-y_j\rVert^2)^{-1}`,R`y\leftarrow y-\eta\frac{\partial C}{\partial y}+\beta(y^{(t)}-y^{(t-1)})`,'For visualising embeddings. Cluster sizes and distances between clusters mean little.');
N('metrics','ml','Evaluation metrics',['stats'],'Numbers that say how good a model is, chosen to match the cost of each error.','On imbalanced data accuracy misleads; use PR-AUC, F1 or cost-weighted metrics.',[
['Precision / recall',R`P=\frac{TP}{TP+FP},\quad R=\frac{TP}{TP+FN},\quad F_1=\frac{2PR}{P+R}`],
['ROC-AUC',R`\text{AUC}=P\big(s(x^+)\gt s(x^-)\big)`],
['R²',R`R^2=1-\frac{SS_{\text{res}}}{SS_{\text{tot}}}`]],'scikit-learn metrics');
N('cv','ml','Cross-validation & tuning',['metrics'],'Estimate generalisation and pick hyperparameters without touching the test set.','Use nested CV when tuning, time-based splits for time series, group splits when rows share a user.',[
['K-fold estimate',R`\widehat{\text{err}}=\tfrac1K\sum_{k=1}^K\text{err}_k`]],'Optuna, scikit-learn');
N('feat','ml','Features & preprocessing',['stats'],'Scaling, encoding, imputation and leakage control.','Fit scalers and encoders on the training split only, then apply to validation and test.',[
['Standardise',R`z=\frac{x-\mu_{\text{train}}}{\sigma_{\text{train}}}`]],'pandas, scikit-learn Pipeline');
}
