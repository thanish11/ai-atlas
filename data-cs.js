/* AI Atlas data, part 7: data structures & algorithms, system design, cloud/DevOps/networking/OS, edge AI & electronics */
{
const A=window.ATLAS,R=String.raw;
const N=(id,d,n,r,w,t,e,k)=>A.N.push({id,d,n,r:r||[],w:w||'',t:t||'',e:e||[],k:k||''});
const at=(after,row)=>{const i=A.D.findIndex(d=>d[0]===after);A.D.splice(i+1,0,row)};
at('ai',['dsa','Data structures & algorithms','#c026d3']);
at('rl',['edge','Edge AI & electronics','#7c3aed']);
at('edge',['sys','System design','#1e3a8a']);
at('sys',['cloud','Cloud, DevOps & networking','#57534e']);

/* ---------- data structures & algorithms ---------- */
N('ds-complex','dsa','Complexity & recurrences',[],'How running time and memory grow with input size.','Know O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ) cold. Master theorem case 3 also needs a·f(n/b) ≤ c·f(n) for some c < 1.',[
['Big-O',R`f(n)=O(g(n))\iff\exists\,c,n_0:\ f(n)\le c\,g(n)\ \ \forall n\ge n_0`],
['Master theorem',R`T(n)=aT(n/b)+f(n):\ \begin{cases}\Theta(n^{\log_ba})&f=O(n^{\log_ba-\epsilon})\\\Theta(n^{\log_ba}\log n)&f=\Theta(n^{\log_ba})\\\Theta(f(n))&f=\Omega(n^{\log_ba+\epsilon})\end{cases}`]],'CLRS ch. 3–4');
N('ds-arrays','dsa','Arrays, lists, stacks & queues',['ds-complex'],'The linear structures everything else is built from.','Dynamic arrays win in practice because of cache locality; linked lists win for O(1) splicing.',[
['Access',R`\text{array }O(1),\quad\text{linked list }O(n)`],
['Dynamic array append',R`\text{amortised }O(1)\ \text{(capacity doubles)}`],
['Stack / queue',R`\text{push, pop, enqueue, dequeue: }O(1)`]]);
N('ds-hash','dsa','Hash tables',['ds-arrays','prob'],'Map keys to buckets with a hash function for expected constant-time lookups.','Resize when the load factor passes about 0.7; a bad hash function turns O(1) into O(n).',[
['Load factor',R`\alpha=n/m`],
['Chaining',R`\mathbb E[\text{search}]=\Theta(1+\alpha)`],
['Open addressing',R`\mathbb E[\text{probes, unsuccessful}]\le\frac1{1-\alpha}`]]);
N('ds-trees','dsa','Trees, BSTs & heaps',['ds-arrays'],'Hierarchical structures for ordered data and priority queues.','Heaps power Dijkstra, top-k and schedulers; BST inorder traversal gives sorted order.',[
['BST operations',R`O(h):\ h=O(\log n)\text{ balanced},\ O(n)\text{ worst}`],
['Heap indexing',R`\text{children of }i:\ 2i+1,\ 2i+2;\quad\text{parent: }\lfloor(i-1)/2\rfloor`],
['Heap costs',R`\text{insert, extract: }O(\log n);\quad\text{build-heap: }O(n)`]]);
N('ds-balanced','dsa','Balanced trees & B-trees',['ds-trees'],'Self-balancing trees keep height logarithmic; B-trees keep it tiny for disks.','Red-black and AVL trees back ordered maps; B+ trees back almost every database index.',[
['AVL height',R`h\lt1.44\log_2(n+2)`],
['B-tree height (min degree t)',R`h\le\log_t\frac{n+1}{2}`]]);
N('ds-sort','dsa','Sorting',['ds-complex'],'Comparison sorts, their lower bound, and linear-time special cases.','Know merge, quick, heap, counting and radix sort, plus which are stable and in place.',[
['Lower bound',R`\log_2(n!)=\Theta(n\log n)\ \text{comparisons}`],
['Merge sort',R`T(n)=2T(n/2)+\Theta(n)=\Theta(n\log n)`],
['Quicksort',R`\Theta(n\log n)\ \text{average},\ \Theta(n^2)\ \text{worst}`],
['Counting / radix',R`O(n+k),\quad O(d(n+k))`]]);
N('ds-search','dsa','Binary search',['ds-sort'],'Halve a sorted search space each step.','Also binary search on the answer: any monotone yes/no predicate.',[
['Cost',R`O(\log n)`],['Safe midpoint',R`\text{mid}=lo+\lfloor(hi-lo)/2\rfloor`]]);
N('ds-graph','dsa','Graphs: BFS, DFS, topological sort',['ds-arrays'],'Represent relations as vertices and edges and traverse them.','BFS gives shortest paths in unweighted graphs; DFS finds cycles, components and topological order.',[
['Traversal',R`O(V+E)\ \text{with adjacency lists}`],['Storage',R`\text{list: }O(V+E),\quad\text{matrix: }O(V^2)`]]);
N('ds-sp','dsa','Shortest paths',['ds-graph','ds-trees'],'Dijkstra, Bellman–Ford and Floyd–Warshall.','Dijkstra fails with negative edges; Bellman–Ford detects negative cycles.',[
['Dijkstra (binary heap)',R`O((V+E)\log V),\ \text{non-negative weights}`],
['Bellman–Ford',R`O(VE)`],
['Floyd–Warshall',R`d_{ij}^{(k)}=\min\big(d_{ij}^{(k-1)},\ d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\big),\ O(V^3)`]]);
N('ds-mst','dsa','Minimum spanning trees & union-find',['ds-graph'],'Connect all vertices at minimum total weight.','Union-find with path compression and union by rank is near constant per operation.',[
['Kruskal',R`O(E\log E)`],['Prim (binary heap)',R`O(E\log V)`],['Union-find',R`O(\alpha(n))\ \text{amortised}`]]);
N('ds-dp','dsa','Dynamic programming',['ds-complex'],'Solve overlapping subproblems once and reuse the answers.','Define the state, the transition, the base case and the fill order; then choose memoisation or a table.',[
['LCS',R`L[i][j]=\begin{cases}L[i-1][j-1]+1&a_i=b_j\\\max(L[i-1][j],L[i][j-1])&\text{otherwise}\end{cases}`],
['0/1 knapsack',R`dp[i][w]=\max\big(dp[i-1][w],\ dp[i-1][w-w_i]+v_i\big)`]]);
N('ds-greedy','dsa','Greedy & divide and conquer',['ds-sort'],'Take the locally best choice, or split, solve and merge.','Greedy needs a proof (exchange argument); otherwise reach for DP.',[
['Activity selection',R`\text{repeatedly pick the compatible activity that finishes first}`],
['Huffman',R`\min\sum_if_i\cdot\operatorname{depth}(i)\ \text{by merging the two least frequent}`]]);
N('ds-strings','dsa','Strings & tries',['ds-hash'],'Pattern matching and prefix structures.','Tries power autocomplete; rolling hashes power plagiarism and dedup checks.',[
['KMP',R`O(n+m)\ \text{with the prefix function}`],
['Rabin–Karp hash',R`h(s)=\sum_is_i\,p^{m-1-i}\bmod M\ \ \text{(rolling update in }O(1))`],
['Trie',R`\text{insert, lookup: }O(L)`]]);
N('ds-prob','dsa','Probabilistic data structures',['ds-hash','prob'],'Bloom filters, HyperLogLog and count-min sketch trade exactness for tiny memory.','Answer "seen before?" and "how many distinct?" at scale; used in caches, databases and analytics.',[
['Bloom filter false positives',R`p\approx\big(1-e^{-kn/m}\big)^k,\quad k^*=\frac mn\ln2`],
['HyperLogLog error',R`\approx\frac{1.04}{\sqrt m}\ \ (m\text{ registers})`]]);

/* ---------- system design ---------- */
N('dbms','sys','Relational databases & SQL',['ds-balanced'],'Tables, keys, relational algebra, SQL, normalisation and transactions.','GATE DA covers ER models, relational algebra, SQL, normalisation and transactions. Index the columns you filter and join on.',[
['Relational algebra',R`\sigma,\ \pi,\ \bowtie,\ \cup,\ -,\ \times`],
['Normal forms',R`\text{BCNF}\Rightarrow\text{3NF}\Rightarrow\text{2NF}\Rightarrow\text{1NF}`],
['ACID',R`\text{atomicity, consistency, isolation, durability}`]]);
N('dwh','sys','Data warehousing & OLAP',['dbms'],'Analytical stores built for aggregates over history.','ETL or ELT into a columnar warehouse. GATE DA includes schemas, concept hierarchies and measures.',[
['Star schema',R`\text{fact table (measures)}\bowtie\text{dimension tables}`],
['OLAP operations',R`\text{roll-up, drill-down, slice, dice, pivot}`]]);
N('sd-basics','sys','Requirements & estimation',['stats'],'Turn a vague prompt into requirements and back-of-the-envelope numbers.','Rough latencies: memory ~100 ns, SSD random read tens of µs, same-datacenter round trip ~0.5 ms, cross-continent ~150 ms.',[
['Average QPS',R`\text{QPS}\approx\frac{\text{DAU}\times\text{requests per user per day}}{86\,400}`],
['Peak',R`\text{peak}\approx2\text{–}3\times\text{average}`],
['Storage',R`\text{items per day}\times\text{size}\times\text{retention days}`]]);
N('sd-scale','sys','Scaling & stateless services',['sd-basics'],'Scale up a bigger machine or scale out more machines.','Go horizontal once servers are stateless; keep sessions in a shared store.',[
['Servers needed',R`\Big\lceil\frac{\text{peak QPS}}{\text{QPS per server}\times\text{target utilisation}}\Big\rceil`]]);
N('net-osi','cloud','OSI & TCP/IP models',[],'Layers from physical links up to applications.','Debug bottom-up: link, IP, port, TLS, HTTP.',[
['Layers',R`\text{Application}\to\text{Transport (TCP/UDP)}\to\text{Network (IP)}\to\text{Link}\to\text{Physical}`]]);
N('net-ip','cloud','IP addressing & subnetting',['net-osi'],'IPv4/IPv6 addresses, CIDR prefixes and routing.','Plan non-overlapping ranges before creating cloud networks.',[
['Usable hosts',R`2^{32-p}-2\ \ \text{for an IPv4 }/p\text{ prefix}`],
['Private ranges',R`10.0.0.0/8,\ 172.16.0.0/12,\ 192.168.0.0/16`]]);
N('net-tcp','cloud','TCP & UDP',['net-ip'],'Reliable ordered streams versus fire-and-forget datagrams.','Long fat pipes need large windows; head-of-line blocking is why HTTP/3 moved to UDP.',[
['Handshake',R`\text{SYN}\to\text{SYN-ACK}\to\text{ACK}\ \ (1\text{ RTT})`],
['Throughput limit',R`\text{throughput}\le\frac{\text{window}}{\text{RTT}},\quad\text{BDP}=\text{bandwidth}\times\text{RTT}`]]);
N('net-dns','cloud','DNS',['net-ip'],'The internet\'s phone book.','Records: A, AAAA, CNAME, MX, TXT, NS. Lower TTLs before a migration.',[
['Resolution',R`\text{resolver}\to\text{root}\to\text{TLD}\to\text{authoritative},\ \text{cached for TTL}`]]);
N('net-http','cloud','HTTP & TLS',['net-tcp','net-dns'],'The web\'s request–response protocol and its encryption layer.','Know status codes, headers, cookies, CORS, keep-alive, WebSockets and server-sent events (how LLM APIs stream).',[
['Versions',R`\text{HTTP/1.1: one request at a time per connection};\ \text{HTTP/2: multiplexed};\ \text{HTTP/3: QUIC over UDP}`],
['TLS 1.3',R`\text{full handshake in 1 RTT, resumption in 0-RTT}`]]);
N('sd-lb','sys','Load balancing',['sd-scale','net-http'],'Spread traffic across healthy servers.','L4 balances TCP connections; L7 understands HTTP paths and headers. Add health checks and connection draining.',[
['Algorithms',R`\text{round robin, least connections, weighted, consistent hashing}`]]);
N('sd-cache','sys','Caching',['sd-basics','ds-hash'],'Keep hot data close and fast.','Plan invalidation and stampede protection (request coalescing, jittered TTLs).',[
['Effective latency',R`t=h\,t_{\text{cache}}+(1-h)\,t_{\text{db}}`],
['Patterns',R`\text{cache-aside, write-through, write-back; evict by LRU, LFU or TTL}`]]);
N('sd-cdn','sys','CDNs & edge caching',['sd-cache','net-dns'],'Serve content from locations near users.','Control behaviour with Cache-Control headers; version static asset names.',[
['Origin load',R`(1-h)\times\text{total requests}`]]);
N('sd-db','sys','NoSQL, indexing & storage engines',['dbms'],'Key-value, document, wide-column, graph, search and vector stores.','Choose by access pattern, not fashion. Postgres covers more cases than people expect.',[
['Engines',R`\text{B-tree: read-optimised};\ \text{LSM-tree: write-optimised, compaction}`],
['Index lookup',R`O(\log n)`]]);
N('sd-replication','sys','Replication',['sd-db'],'Copies of data on several nodes for durability and read scale.','Replication lag breaks read-your-writes; route a user\'s reads to the leader right after they write.',[
['Quorum',R`W+R\gt N\ \Rightarrow\ \text{reads overlap the latest write}`]]);
N('sd-shard','sys','Sharding & consistent hashing',['sd-replication','ds-hash'],'Split data across nodes by key.','Pick a shard key that spreads load and keeps related data together; virtual nodes even out hot spots.',[
['Modulo hashing',R`\text{shard}=h(k)\bmod N\ \text{moves almost every key when }N\text{ changes}`],
['Consistent hashing',R`\approx K/N\ \text{keys move when a node joins}`]]);
N('sd-cap','sys','CAP, PACELC & consistency',['sd-replication'],'What distributed stores can promise when the network misbehaves.','Consistency ladder: linearisable, sequential, causal, read-your-writes, eventual.',[
['CAP',R`\text{during a partition: choose consistency or availability}`],
['PACELC',R`\text{else, with no partition: trade latency against consistency}`]]);
N('sd-consensus','sys','Consensus (Raft, Paxos)',['sd-cap'],'Agree on one value or log across unreliable nodes.','Used by etcd, ZooKeeper and Kafka (KRaft). Use a proven library; do not write your own.',[
['Majority quorum',R`q=\lfloor N/2\rfloor+1,\quad N=2f+1\ \text{tolerates }f\text{ failures}`]]);
N('sd-queue','sys','Queues & event streaming',['sd-scale'],'Decouple producers from consumers with buffers and logs.','Delivery is usually at-least-once, so make consumers idempotent. Kafka orders messages within a partition.',[
['Little\'s law',R`L=\lambda W`],
['Stability',R`\rho=\lambda/\mu\lt1\ \text{or the queue grows without bound}`]]);
N('sd-api','sys','API design (REST, gRPC, GraphQL)',['net-http'],'Contracts between services and clients.','Version, paginate with cursors, return clear errors, document with OpenAPI.',[
['Idempotency',R`f(f(x))=f(x):\ \text{GET, PUT, DELETE; POST needs an idempotency key}`]]);
N('sd-rate','sys','Rate limiting',['sd-api'],'Protect services from overload and abuse.','Limit per user and per key; LLM APIs limit both requests and tokens per minute.',[
['Token bucket',R`\text{tokens}\leftarrow\min(b,\ \text{tokens}+r\,\Delta t);\ \text{allow if tokens}\ge1`],
['Sliding window',R`\text{count requests in the last }W\text{ seconds}`]]);
N('sd-micro','sys','Microservices & resilience',['sd-api','sd-queue'],'Split by business capability and survive partial failure.','Start as a modular monolith. Add timeouts, retries with jitter, circuit breakers and bulkheads.',[
['Backoff',R`t_k=\min\big(t_{\max},\ t_0\cdot2^k\big)+\text{jitter}`]]);
N('sd-avail','sys','Availability & SLOs',['sd-scale','stats'],'How often the system works, measured and budgeted.','Redundancy multiplies nines; dependencies in series divide them.',[
['Availability',R`A=\frac{\text{MTBF}}{\text{MTBF}+\text{MTTR}}`],
['Series / parallel',R`A_{\text{series}}=\prod_iA_i,\quad A_{\text{parallel}}=1-\prod_i(1-A_i)`],
['Downtime',R`99.9\%\approx8.8\text{ h/yr},\quad99.99\%\approx53\text{ min/yr}`]]);
N('sd-obs','sys','Observability',['sd-avail'],'Logs, metrics and traces that explain what happened.','One request ID across services; alert on SLO burn, not raw CPU.',[
['Golden signals',R`\text{latency (p50, p95, p99), traffic, errors, saturation}`]]);
N('sd-cases','sys','Classic system designs',['sd-lb','sd-cache','sd-shard','sd-queue'],'Worked designs that combine the building blocks.','Practise: URL shortener, rate limiter, news feed, chat, notifications, ride sharing, autocomplete, video streaming.',[
['URL shortener keyspace',R`62^7\approx3.5\times10^{12}\ \text{codes of length 7}`]]);
N('sd-llm','sys','LLM systems at scale',['sd-cases','serving','rag','sd-rate'],'Gateways, routing, caching and GPU capacity for AI products.','Gateway with auth, routing and fallbacks; prompt and semantic caching; queue GPU work; stream tokens; track cost per tenant.',[
['GPU capacity',R`\text{GPUs}\approx\Big\lceil\frac{\text{peak tokens/s}}{\text{tokens/s per GPU}}\Big\rceil`]]);

/* ---------- cloud, DevOps, networking, OS ---------- */
N('net-security','cloud','Network security & auth',['net-http'],'Encryption, firewalls, OAuth/OIDC and tokens.','TLS everywhere, least-privilege rules, short-lived tokens, secrets out of code.',[
['Public-key crypto',R`\text{encrypt with public, decrypt with private};\ \text{sign with private, verify with public}`]]);
N('os','cloud','Operating systems',[],'Processes, threads, scheduling, memory and file systems.','Also a GATE CS staple: deadlock conditions, paging, page replacement.',[
['Effective access time',R`\text{EAT}=(1-p)\,t_{\text{mem}}+p\,t_{\text{fault}}`],
['Scheduling',R`\text{FCFS, SJF, round robin, priority, MLFQ}`]],'OSTEP');
N('linux','cloud','Linux & the shell',['os'],'The environment every server and GPU box runs.','Pipes, grep/awk/sed, ps/top, systemd, ssh, cron, journalctl.',[
['Permissions',R`r=4,\ w=2,\ x=1;\ \ \texttt{chmod 750}:\ \text{owner rwx, group r-x, others none}`]]);
N('cl-cloud','cloud','Cloud fundamentals',['net-ip'],'Renting compute, storage and services on demand.','Regions and availability zones, shared responsibility, pay-as-you-go pricing.',[
['Service models',R`\text{IaaS}\to\text{PaaS}\to\text{SaaS},\ \text{plus FaaS (serverless)}`]]);
N('cl-compute','cloud','VMs, containers & serverless',['cl-cloud','os'],'The three ways to run code in the cloud.','Containers for most APIs; serverless for spiky event work (watch cold starts); GPUs through VMs or managed endpoints.',[
['Serverless cost',R`\approx\text{invocations}\times\text{duration}\times\text{memory}\times\text{unit price}`]]);
N('cl-storage','cloud','Cloud storage',['cl-cloud'],'Object, block and file storage.','Object storage for datasets and models; lifecycle rules move cold data to cheaper tiers.',[
['Types',R`\text{object (S3, Blob)},\ \text{block (disks)},\ \text{file (NFS, SMB)}`]]);
N('cl-vpc','cloud','Cloud networking (VPC / VNet)',['cl-cloud','net-ip'],'Private networks, subnets and controlled entry points.','Keep databases and vector stores on private endpoints; expose only the gateway.',[
['Pieces',R`\text{VNet}\to\text{subnets}\to\text{security groups}\to\text{NAT, load balancer, private endpoints}`]]);
N('cl-iam','cloud','Identity & access',['cl-cloud','net-security'],'Who can do what to which resource.','Use managed identities instead of keys; keep secrets in Key Vault or Secrets Manager.',[
['RBAC',R`\text{assignment}=\text{principal}+\text{role}+\text{scope}`]]);
N('cl-azure','cloud','Azure for AI engineers',['cl-compute','cl-iam'],'The Azure services an AI application usually needs.','AZ-900 for fundamentals, AI-102 for Azure AI engineering.',[
['Typical stack',R`\text{Container Apps / App Service / AKS}+\text{Azure OpenAI}+\text{AI Search}+\text{Key Vault}+\text{Monitor}`]],'Microsoft Learn');
N('dv-git','cloud','Git & workflows',['linux'],'Version control and collaboration.','Trunk-based development with short-lived branches and pull requests.',[
['Model',R`\text{commits form a DAG; branches and tags are pointers}`]]);
N('dv-docker','cloud','Docker & containers',['linux','cl-compute'],'Package an app with its dependencies.','Multi-stage builds, small base images, one process per container, non-root user.',[
['Image',R`\text{stack of read-only layers, one per build step}`]]);
N('dv-k8s','cloud','Kubernetes',['dv-docker'],'Run and scale containers across a cluster.','Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, probes, requests and limits.',[
['Horizontal pod autoscaler',R`\text{desired}=\Big\lceil\text{current}\times\frac{\text{current metric}}{\text{target metric}}\Big\rceil`]]);
N('dv-cicd','cloud','CI/CD',['dv-git','dv-docker'],'Automate build, test and deploy.','Blue–green or canary releases with automatic rollback.',[
['DORA metrics',R`\text{deploy frequency, lead time, change failure rate, time to restore}`]],'GitHub Actions, Azure DevOps');
N('dv-iac','cloud','Infrastructure as code',['cl-cloud','dv-git'],'Declare cloud resources in versioned files.','Terraform or Bicep; remote state with locking; one module per environment.',[
['Workflow',R`\text{write}\to\text{plan}\to\text{review}\to\text{apply}`]]);
N('dv-obs','cloud','Monitoring & SRE',['dv-k8s','sd-avail'],'Keep production healthy with measurable goals.','Prometheus and Grafana or Azure Monitor; runbooks and blameless postmortems.',[
['Error budget',R`1-\text{SLO}:\ 99.9\%\Rightarrow43.2\text{ min per 30 days}`],
['Burn rate',R`\frac{\text{observed error rate}}{1-\text{SLO}}`]],'Google SRE books');

/* ---------- electronics, embedded, edge AI ---------- */
N('el-basics','edge','Voltage, current & resistance',[],'Ohm\'s law, power and Kirchhoff\'s laws.','Measure with a multimeter: voltage in parallel, current in series.',[
['Ohm\'s law',R`V=IR`],['Power',R`P=VI=I^2R=\frac{V^2}{R}`],['Kirchhoff',R`\sum I_{\text{in}}=\sum I_{\text{out}},\quad\sum_{\text{loop}}V=0`]]);
N('el-rc','edge','Resistor networks & dividers',['el-basics'],'Combine resistors and divide voltages.','Pull-up and pull-down resistors give digital inputs a defined level.',[
['Series / parallel',R`R_s=\sum_iR_i,\quad\frac1{R_p}=\sum_i\frac1{R_i}`],
['Voltage divider',R`V_{\text{out}}=V_{\text{in}}\frac{R_2}{R_1+R_2}`]]);
N('el-cap','edge','Capacitors, inductors & RC circuits',['el-rc','calc'],'Components that store energy and shape signals over time.','RC filters smooth sensor readings and debounce buttons.',[
['Charge',R`Q=CV`],['Charging curve',R`V(t)=V_0\big(1-e^{-t/RC}\big),\quad\tau=RC`],
['Low-pass cutoff',R`f_c=\frac1{2\pi RC}`],['Inductor',R`V=L\frac{dI}{dt}`]]);
N('el-diode','edge','Diodes & LEDs',['el-basics'],'One-way valves for current, and light from them.','About 0.7 V drop for silicon; flyback diodes protect transistors that drive coils and motors.',[
['LED resistor',R`R=\frac{V_s-V_f}{I_f}`]]);
N('el-trans','edge','Transistors & MOSFETs',['el-diode'],'Electronic switches and amplifiers.','Use a logic-level MOSFET to switch motors and LED strips from a microcontroller pin.',[
['BJT',R`I_C=\beta I_B`],['MOSFET switch',R`\text{on when }V_{GS}\gt V_{th};\quad P_{\text{loss}}=I^2R_{DS(on)}`]]);
N('el-opamp','edge','Op-amps & comparators',['el-trans'],'Amplify, buffer and compare analog signals.','Condition sensor signals; add hysteresis (Schmitt trigger) to stop chatter.',[
['Non-inverting gain',R`G=1+\frac{R_f}{R_g}`],['Inverting gain',R`G=-\frac{R_f}{R_{\text{in}}}`]]);
N('el-digital','edge','Digital logic',['el-trans'],'Gates, Boolean algebra, flip-flops and state machines.','Combinational vs sequential logic; counters and finite-state machines.',[
['De Morgan',R`\overline{A\cdot B}=\bar A+\bar B,\quad\overline{A+B}=\bar A\cdot\bar B`],
['Universality',R`\text{NAND alone can build every gate}`]]);
N('el-arch','edge','Computer architecture',['el-digital'],'CPUs, memory hierarchy and instruction sets.','Nand2Tetris builds a whole computer up from NAND gates.',[
['AMAT',R`t_{\text{hit}}+\text{miss rate}\times\text{miss penalty}`],
['CPU time',R`T=\text{instructions}\times\text{CPI}\times\text{clock period}`]]);
N('el-signals','edge','Signals, sampling & ADCs',['el-cap'],'Turning the analog world into numbers.','Anti-alias filter before the ADC; FFT and MFCC features for audio models.',[
['Nyquist',R`f_s\gt2f_{\max}`],['ADC step',R`\text{LSB}=\frac{V_{\text{ref}}}{2^n}`],['Ideal SNR',R`\approx6.02n+1.76\text{ dB}`]]);
N('el-power','edge','Power, batteries & PWM',['el-basics'],'Budget energy for devices that run unplugged.','Deep sleep dominates battery life; derate rated capacity by roughly 20–30%.',[
['Battery life',R`t\approx\frac{\text{capacity (mAh)}}{\bar I\ \text{(mA)}}\ \text{hours}`],
['Average current',R`\bar I=D\,I_{\text{active}}+(1-D)\,I_{\text{sleep}}`],
['PWM',R`V_{\text{avg}}=D\,V_{\text{supply}}`]]);
N('em-mcu','edge','Microcontrollers',['el-digital'],'Small computers with GPIO, timers, ADCs and interrupts.','Arduino to learn, ESP32 for Wi-Fi and BLE, STM32 or RP2040 for performance.',[
['Timer frequency',R`f=\frac{f_{\text{clk}}}{\text{prescaler}\times(\text{period}+1)}`]]);
N('em-protocols','edge','UART, I²C & SPI',['em-mcu'],'How chips talk to each other.','A cheap logic analyser is the best debugging tool here.',[
['UART time per byte',R`t=\frac{10\text{ bits (8N1)}}{\text{baud}}`],
['Compare',R`\text{UART: 2 wires};\ \text{I}^2\text{C: 2 wires, addressed};\ \text{SPI: 4 wires, fastest}`]]);
N('em-sensors','edge','Sensors & actuators',['em-mcu','el-signals'],'Cameras, IMUs, microphones, distance and temperature sensors; motors and relays.','Drive motors through driver boards, never straight from a pin. Calibrate against known references.',[
['Linear calibration',R`y=a\,x_{\text{raw}}+b`]]);
N('em-rtos','edge','Firmware & RTOS',['em-mcu','os'],'Structure embedded code for timing guarantees.','Superloop for simple devices; FreeRTOS or Zephyr tasks, queues and priorities when timing matters.',[
['Rate-monotonic test',R`U=\sum_i\frac{C_i}{T_i}\le n\big(2^{1/n}-1\big)`]]);
N('em-iot','edge','IoT connectivity',['em-protocols','net-tcp'],'Getting device data to the cloud.','MQTT over Wi-Fi for most projects; BLE for phones and wearables; LoRa for long range and low data rates.',[
['MQTT QoS',R`0:\ \text{at most once};\ \ 1:\ \text{at least once};\ \ 2:\ \text{exactly once}`]]);
N('em-sbc','edge','Single-board computers & accelerators',['em-mcu','os'],'Linux boards and NPUs for heavier edge workloads.','Raspberry Pi for general Linux; Jetson Orin for GPU inference; Coral and Hailo NPUs for int8 vision.',[
['Efficiency',R`\text{TOPS/W}=\frac{\text{tera-operations per second}}{\text{watts}}`]]);
N('ed-compress','edge','Model compression for edge',['quant','distill','reg'],'Make models small and fast enough for devices.','Order: efficient architecture (MobileNet, EfficientNet), distil, quantise to int8, then prune.',[
['Quantisation-aware training',R`\frac{\partial\,\operatorname{round}(x)}{\partial x}\approx1\ \ \text{(straight-through estimator)}`],
['Magnitude pruning',R`\text{zero the smallest }s\%\text{ of }|w|,\ \text{then fine-tune}`]]);
N('ed-tinyml','edge','TinyML on microcontrollers',['ed-compress','em-mcu','cnn'],'Run ML on devices with kilobytes of memory.','Keyword spotting, gestures and anomaly detection with int8 models of tens to hundreds of KB.',[
['Fit check',R`\text{weights (flash)}+\text{peak activations (SRAM)}\le\text{device limits}`]],'Edge Impulse, LiteRT for Microcontrollers');
N('ed-runtime','edge','Edge runtimes',['ed-compress'],'Convert and run models on CPUs, GPUs and NPUs.','Check accuracy after every conversion; operator support differs between runtimes.',[
['Export path',R`\text{PyTorch}\to\text{ONNX / LiteRT}\to\text{TensorRT, OpenVINO or an NPU SDK}`]],'ONNX Runtime, LiteRT, TensorRT, OpenVINO');
N('ed-perf','edge','Edge performance budgeting',['ed-runtime','latency'],'Latency, memory and energy on the real device.','Profile per layer; report p99 latency and measured power, not datasheet TOPS.',[
['Roofline',R`\text{attainable FLOP/s}=\min\big(\text{peak FLOP/s},\ \text{bandwidth}\times\text{arithmetic intensity}\big)`],
['Energy per inference',R`E=P\times t`]]);
N('ed-vision','edge','Edge vision pipelines',['detect','ed-runtime','kalman'],'Camera to detection to tracking to events, on device.','Track with SORT or ByteTrack (Kalman filter inside); skip frames and crop regions of interest to save compute.',[
['Frame rate',R`\text{fps}=\frac1{t_{\text{capture}}+t_{\text{pre}}+t_{\text{infer}}+t_{\text{post}}}`]]);
N('ed-fed','edge','Federated & on-device learning',['o-sgd','ed-tinyml'],'Train across devices without collecting raw data.','Watch non-IID data across clients and the cost of each communication round.',[
['FedAvg',R`w_{t+1}=\sum_k\frac{n_k}{n}\,w_{t+1}^{k}`]]);
N('ed-llm','edge','On-device LLMs',['quant','kvcache','ed-runtime'],'Run small language models on laptops, phones and Jetson boards.','llama.cpp with GGUF files; 1–8B models at 4-bit; budget memory for the KV cache too.',[
['Weights memory',R`\approx\text{params}\times\frac{\text{bits}}{8}\ \ (8\text{B at 4-bit}\approx4\text{ GB})`]],'llama.cpp, Ollama, MLC');
}
