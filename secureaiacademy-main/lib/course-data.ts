/**
 * Course Data Structure — Secure AI Academy
 * All curriculum content for independent hosting.
 */

import { moduleTabs } from './tab-content';

export interface Tab {
  name: string;
  content: string;
}

export interface ContentSection {
  title: string;
  color: 'purple' | 'yellow' | 'blue' | 'green' | 'red' | 'gray';
  content: string;
  items?: string[];
}

export interface Module {
  id: string;
  chapterId: string;
  chapterNumber: number;
  moduleNumber: number;
  title: string;
  moduleCode: string;
  tabs: Tab[];
  sections: ContentSection[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  description: string;
  moduleCount: number;
  modules: Module[];
}

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
}

export interface LabItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  tag: string;
}

// Helper to create standard tabs
function stdTabs(extra?: Tab[]): Tab[] {
  const base: Tab[] = [
    { name: 'Technical Breakdown', content: 'Technical architecture and implementation details for this module.' },
    { name: 'Interview Preparation', content: 'Common interview questions and preparation strategies for this topic.' },
    { name: 'Key Takeaways', content: 'Essential points to remember from this module.' },
    { name: 'Security Checklist', content: 'Practical security checklist items derived from this module.' },
    { name: 'Knowledge Check', content: 'Self-assessment questions to verify your understanding.' },
  ];
  return extra ? [...extra, ...base] : base;
}

// ============================================================
// CHAPTERS METADATA
// ============================================================

export const chapters = [
  { id: 'chapter1', number: 1, title: 'Introduction to AI Security', description: 'Foundation concepts of AI security, landscape, attack surfaces, and ML fundamentals.', moduleCount: 9 },
  { id: 'chapter2', number: 2, title: 'Understanding & Attacking Large Language Models', description: 'LLM architecture, attack tactics, MITRE ATLAS, and real-world LLM attack tools.', moduleCount: 4 },
  { id: 'chapter3', number: 3, title: 'LLM Top 10 Vulnerabilities', description: 'OWASP Top 10 for LLMs: prompt injection, data poisoning, insecure output, model theft, and more.', moduleCount: 5 },
  { id: 'chapter4', number: 4, title: 'AI Attacks & Defenses via DevSecOps', description: 'AI in DevSecOps pipelines, real-world attacks, tooling, and defensive implementations.', moduleCount: 2 },
  { id: 'chapter5', number: 5, title: 'Threat Modeling AI Systems', description: 'STRIDE for LLMs, threat libraries, DFD diagramming, risk rating and management.', moduleCount: 2 },
  { id: 'chapter6', number: 6, title: 'Supply Chain Attacks in AI', description: 'AI supply chain security, SLSA, SBOM, model signing, dependency attacks, and trojanized models.', moduleCount: 2 },
  { id: 'chapter7', number: 7, title: 'Governance, Compliance & Emerging Threats', description: 'AI governance frameworks, EU AI Act, NIST RMF, ISO 42001, and emerging AI threats.', moduleCount: 2 },
  { id: 'chapter8', number: 8, title: 'AI Governance: EU AI Act, ISO 42001, ISO 42005 & AIGP', description: 'EU AI Act compliance, ISO/IEC 42001 AI Management Systems, ISO/IEC 42005 AI Risk Assessment, and AIGP certification preparation.', moduleCount: 5 },
];

// ============================================================
// ALL MODULES — Full Course Content (31 modules)
// ============================================================

export const allModules: Module[] = [
  // ===== CHAPTER 1: Introduction to AI Security (9 modules) =====
  {
    id: 'mod-01', chapterId: 'chapter1', chapterNumber: 1, moduleNumber: 1,
    title: 'Course Introduction', moduleCode: 'SEC-01 · MOD-01',
    tabs: moduleTabs['mod-01'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'This course is a comprehensive, structured certification program for AI Security covering the full spectrum from AI fundamentals and machine learning to advanced LLM attack techniques, OWASP LLM Top 10, AI-aware DevSecOps, threat modeling, supply chain security, and regulatory compliance. The curriculum is built around three pillars: 1. UNDERSTAND: How AI and ML systems work at a technical level. 2. ATTACK: Adversarial techniques threat actors use against AI systems. 3. DEFEND: Practical, deployable defensive controls and governance frameworks.' },
      { title: 'Why It Matters', color: 'yellow', content: 'AI is deeply embedded in critical infrastructure, financial systems, healthcare, legal processes, and national security. Organizations are deploying LLMs and ML systems faster than they can secure them, creating a massive skills gap. Certified AI security professionals command premium salaries (30-50% above traditional security roles) and are positioned at the cutting edge of the fastest-moving area in security.' },
      { title: 'Core Concepts', color: 'blue', content: 'Key concepts covered in this module:', items: [
        'AI Security fundamentals: protecting AI systems from adversarial manipulation, data poisoning, model theft, and misuse',
        '7-chapter architecture: Foundations → LLM Attacks → OWASP LLM Top 10 → DevSecOps → Threat Modeling → Supply Chain → Governance',
        'Each module includes: conceptual content, technical breakdown, interview preparation, and knowledge checks',
        'Lab environment: Python, Docker, Ollama (local LLMs), LangChain, Garak, LLM Guard, Picklescan, Cosign',
        'Certification exam covers 7 domains: AI/ML Fundamentals (15%), LLM Architecture (20%), OWASP LLM (20%), DevSecOps (15%), Threat Modeling (10%), Supply Chain (10%), Governance (10%)',
      ]},
    ],
  },
  {
    id: 'mod-02', chapterId: 'chapter1', chapterNumber: 1, moduleNumber: 2,
    title: 'About Certification', moduleCode: 'SEC-01 · MOD-02',
    tabs: moduleTabs['mod-02'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'The AI Security Certification validates deep, practical expertise in securing AI and ML systems. It covers the complete AI security lifecycle: understanding AI/ML architecture, executing and defending against adversarial attacks, AI-specific threat modeling, AI-aware DevSecOps, supply chain security, and regulatory compliance.' },
      { title: 'Why It Matters', color: 'yellow', content: 'The demand for AI security specialists dramatically outpaces supply. Over 70% of organizations deploying AI report a lack of qualified security staff. Salary data shows AI security specialists earning 30-50% premiums over traditional security roles.' },
      { title: 'Core Concepts', color: 'blue', content: 'Certification exam domains:', items: [
        'Domain 1: AI & ML Fundamentals (15%) — AI types, ML pipeline, deep learning, RAG',
        'Domain 2: LLM Architecture & Attacks (20%) — Transformer internals, MITRE ATLAS, attack tools',
        'Domain 3: OWASP LLM Top 10 (20%) — All 10 vulnerability classes, exploitation and mitigation',
        'Domain 4: AI DevSecOps (15%) — CI/CD security, Picklescan, Garak, LLM Guard, ModelScan',
        'Domain 5: AI Threat Modeling (10%) — STRIDE for LLMs, DFD, threat libraries',
        'Domain 6: Supply Chain Security (10%) — SLSA, SBOM/MLBOM, model signing',
        'Domain 7: Governance & Compliance (10%) — EU AI Act, NIST AI RMF, ISO 42001, AIGP',
      ]},
    ],
  },
  {
    id: 'mod-03', chapterId: 'chapter1', chapterNumber: 1, moduleNumber: 3,
    title: 'Course Lab Environment', moduleCode: 'SEC-01 · MOD-03',
    tabs: moduleTabs['mod-03'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'The course lab environment is a purpose-built, isolated setup for safely experimenting with AI systems, executing attack simulations, and testing defensive controls without risking production systems or violating API terms of service. It runs locally using Docker and Ollama for local LLM deployment.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Hands-on experience is irreplaceable. Understanding prompt injection conceptually is very different from successfully executing a multi-step injection attack against a real AI agent. Labs build practical skills and muscle memory required for real engagements.' },
      { title: 'Core Concepts', color: 'blue', content: 'Lab environment components:', items: [
        'Python 3.10+ with virtual environments — isolation for different lab exercises',
        'Docker Desktop — containerized environments preventing host system contamination',
        'Ollama — runs open-source LLMs locally (Llama3, Mistral) for safe attack testing without API costs',
        'Garak — automated LLM vulnerability scanner for systematic vulnerability probing',
        'LLM Guard — input/output sanitization library for defensive labs',
        'Picklescan — detects malicious Python pickle operators in ML model files',
        'BackdoorBox — backdoor attack and defense research framework',
      ]},
    ],
  },
  {
    id: 'mod-04', chapterId: 'chapter1', chapterNumber: 1, moduleNumber: 4,
    title: 'Overview of AI Security', moduleCode: 'SEC-01 · MOD-04',
    tabs: moduleTabs['mod-04'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'AI security encompasses the practices, tools, methodologies, and governance frameworks required to protect AI systems throughout their entire lifecycle against adversarial attacks, manipulation, theft, and misuse. Unlike traditional software security, AI security must contend with probabilistic, opaque systems whose behavior is determined by data as much as code.' },
      { title: 'Why It Matters', color: 'yellow', content: 'AI systems now make consequential decisions at unprecedented scale. A single compromised LLM deployed across a major enterprise simultaneously affects millions of users. Medical AI, financial AI, and security AI are all high-stakes targets. For security professionals, this creates both urgency and massive career opportunity.' },
      { title: 'Core Concepts', color: 'blue', content: 'Four-layer AI attack surface:', items: [
        'DATA LAYER: Training data poisoning, adversarial examples at inference, privacy attacks (membership inference, model inversion)',
        'MODEL LAYER: Backdoor/trojan attacks, adversarial robustness failures, model theft via API extraction',
        'INFRASTRUCTURE LAYER: ML pipeline compromise, supply chain attacks, pickle deserialization RCE, credential theft',
        'APPLICATION LAYER: Prompt injection, jailbreaking, insecure plugin integration, excessive agency, RAG corpus poisoning',
        'CIA TRIAD FOR AI: Confidentiality (model weights, training data), Integrity (model behavior under adversarial conditions), Availability (resilience to DoS)',
        'PRIVACY AS SECURITY: Membership inference and training data extraction are security attacks with GDPR/HIPAA compliance implications',
        'NOVEL THREAT CLASSES: Adversarial examples, prompt injection, hallucination exploitation, emergent capability abuse, AI worms',
      ]},
    ],
  },
  {
    id: 'mod-05', chapterId: 'chapter1', chapterNumber: 1, moduleNumber: 5,
    title: 'Basics of AI and Machine Learning', moduleCode: 'SEC-01 · MOD-05',
    tabs: moduleTabs['mod-05'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Artificial Intelligence is the simulation of human intelligence by machines. Machine Learning is the dominant AI paradigm — systems learn patterns from data rather than following explicit rules. Deep Learning is the ML subset using multi-layered neural networks, driving modern AI breakthroughs in vision, speech, and language.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Every major AI attack technique directly exploits fundamental ML properties. Adversarial examples exploit gradient computability. Data poisoning exploits training data dependence. Membership inference exploits overfitting. Without understanding these ML fundamentals, AI security professionals are fighting blind.' },
      { title: 'Core Concepts', color: 'blue', content: 'ML paradigms and their security implications:', items: [
        'Supervised Learning: labeled (input, output) pairs — classification, regression. SECURITY: adversarial examples, label flipping, backdoors',
        'Unsupervised Learning: pattern discovery without labels — clustering, anomaly detection. SECURITY: cluster poisoning, anomaly detector evasion',
        'Reinforcement Learning: reward-based optimization — agents, game playing. SECURITY: reward hacking, policy poisoning',
        'The ML Pipeline: Data Collection → Preprocessing → Training → Evaluation → Deployment → Inference',
        'Overfitting creates membership inference vulnerability — model behaves differently on training vs. unseen data',
        'Transfer learning creates supply chain risk — backdoors in pre-trained models propagate to fine-tuned models',
        'Gradient descent: both the training algorithm AND the mechanism enabling adversarial example generation',
      ]},
    ],
  },
  {
    id: 'mod-06', chapterId: 'chapter1', chapterNumber: 1, moduleNumber: 6,
    title: 'Types of AI', moduleCode: 'SEC-01 · MOD-06',
    tabs: moduleTabs['mod-06'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'AI systems are categorized by capability (Narrow vs General AI) and learning paradigm. Each type presents distinct security challenges. Narrow AI (ANI) is today\'s AI — exceptional on specific tasks, zero generalization beyond training distribution. All commercial AI is ANI. AGI remains hypothetical.' },
      { title: 'Why It Matters', color: 'yellow', content: 'The specific type of AI determines which attack vectors are most relevant. Classifiers face adversarial examples. Reinforcement learning agents face reward hacking. LLMs face prompt injection. Computer vision systems face physical adversarial patches. Tailoring your security approach to the AI type is essential.' },
      { title: 'Core Concepts', color: 'blue', content: 'AI types and their attack surfaces:', items: [
        'Supervised Learning attacks: adversarial examples (FGSM, PGD, C&W), label flipping, backdoor triggers, model inversion',
        'Unsupervised Learning attacks: cluster poisoning, anomaly detector evasion via gradual distribution shift',
        'Reinforcement Learning attacks: reward hacking (unintended reward maximization), adversarial observations, reward poisoning',
        'NLP/LLM attacks: prompt injection, jailbreaking, tokenization boundary exploitation, context manipulation',
        'Computer Vision attacks: adversarial patches (location-independent, printable), frequency-domain attacks, physical adversarial examples',
        'Adversarial transferability: surrogate model attacks transfer to target model via shared linear features',
      ]},
    ],
  },
  {
    id: 'mod-07', chapterId: 'chapter1', chapterNumber: 1, moduleNumber: 7,
    title: 'Core Components of AI Systems', moduleCode: 'SEC-01 · MOD-07',
    tabs: moduleTabs['mod-07'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Every AI system rests on three foundational pillars: algorithms/models (the mathematical functions that learn and predict), data (the training and inference inputs), and computing power (the hardware infrastructure). Security failures at any pillar can compromise the entire system.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Organizations often focus entirely on algorithm security while neglecting data security and infrastructure security. A comprehensive AI security program must address all three. Training data is often the weakest link — provenance and integrity controls are frequently absent.' },
      { title: 'Core Concepts', color: 'blue', content: 'Three pillars of AI systems:', items: [
        'ALGORITHMS: Model architecture — security: adversarial robustness, formal verification, interpretability',
        'MODEL WEIGHTS: Trained parameters — security: integrity verification (checksums, signing), backdoor scanning, access control',
        'TRAINING DATA: Labeled datasets — security: provenance verification, integrity checks, poisoning detection, PII audit',
        'INFERENCE DATA: User inputs — security: input validation, adversarial detection, rate limiting, prompt injection filtering',
        'GPU/TPU INFRASTRUCTURE: Training compute — security: access control, data isolation, model exfiltration prevention',
        'ML FRAMEWORKS: TensorFlow, PyTorch, JAX — security: CVE tracking, dependency scanning, supply chain integrity',
        'MODEL SERVING: REST/gRPC endpoints — security: authentication, authorization, rate limiting, output validation',
      ]},
    ],
  },
  {
    id: 'mod-08', chapterId: 'chapter1', chapterNumber: 1, moduleNumber: 8,
    title: 'Retrieval Augmented Generation (RAG)', moduleCode: 'SEC-01 · MOD-08',
    tabs: moduleTabs['mod-08'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'RAG enhances LLM outputs by dynamically retrieving relevant information from an external knowledge base at inference time. The flow: User query → embedding → vector DB similarity search → top-k document retrieval → context injection into LLM prompt → generation. RAG powers enterprise knowledge bases, customer service bots, legal research tools, and medical information systems.' },
      { title: 'Why It Matters', color: 'yellow', content: 'RAG introduces a critical attack surface: corpus poisoning combined with indirect prompt injection. An attacker who can insert malicious documents into the knowledge base can inject instructions into every user session that queries related topics — a single poisoned document can affect millions of users without ever directly interacting with them.' },
      { title: 'Core Concepts', color: 'blue', content: 'RAG architecture and security:', items: [
        'Document Ingestion Pipeline: source documents → chunking → embedding → vector DB storage — each stage is an attack surface',
        'Embedding Models: convert text to dense vectors — embedding inversion can extract private text from vectors',
        'Vector Databases (Chroma, Pinecone, Weaviate, pgvector): same security requirements as any database',
        'CORPUS POISONING: Injecting documents with hidden malicious instructions into the knowledge base',
        'INDIRECT PROMPT INJECTION: LLM processes retrieved document as trusted context and executes embedded instructions',
        'No architectural trust boundary: retrieved context and system instructions are processed identically by the LLM',
        'Content provenance: tracking which documents entered the corpus is essential for forensics and rollback',
      ]},
    ],
  },
  {
    id: 'mod-09', chapterId: 'chapter1', chapterNumber: 1, moduleNumber: 9,
    title: 'Basics of Deep Learning', moduleCode: 'SEC-01 · MOD-09',
    tabs: moduleTabs['mod-09'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Deep Learning uses artificial neural networks with many hidden layers to learn hierarchical feature representations. Each layer transforms input into progressively more abstract representations. This enabled breakthroughs in vision (AlexNet 2012), speech, and NLP (Transformers 2017) that drove the AI revolution. Modern LLMs are all Transformer-based deep learning models.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Deep learning\'s mathematical properties directly create the vulnerability classes attackers exploit. Differentiability enables adversarial examples. Overparameterization enables backdoor attacks. The Transformer attention mechanism has no hardcoded trust boundary between system and user prompts. Understanding architecture is prerequisite to understanding AI security.' },
      { title: 'Core Concepts', color: 'blue', content: 'Deep learning fundamentals and security:', items: [
        'Neural Network Layers: dense (high-dim adversarial subspace), convolutional (spatial frequency attacks, adversarial patches), attention (differentiable, hijackable)',
        'Backpropagation: efficient gradient computation via chain rule — enables both model training AND adversarial attack generation',
        'Activation Functions: ReLU (non-saturating), sigmoid, softmax — each creates specific gradient flow properties',
        'CNN Security: adversarial patches work location-independently; physical adversarial attacks work in real world',
        'Transformer Attention: Attention(Q,K,V) = softmax(QK^T/√d_k)V — differentiable, no trust boundary, enables attention hijacking',
        'Emergent Capabilities: appear suddenly at scale, unpredictable security implications including unintended dual-use capabilities',
        'Physical Adversarial Attacks: printable stickers/patches that fool real-world camera systems at any position/scale',
      ]},
    ],
  },

  // ===== CHAPTER 2: Understanding & Attacking LLMs (4 modules) =====
  {
    id: 'mod-10', chapterId: 'chapter2', chapterNumber: 2, moduleNumber: 1,
    title: 'Introduction to Large Language Models', moduleCode: 'SEC-02 · MOD-10',
    tabs: moduleTabs['mod-10'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Large Language Models (LLMs) are neural networks with billions of parameters trained on massive text corpora to predict the next token. Despite this simple objective, they develop emergent capabilities — reasoning, code generation, instruction following, summarization. Modern LLMs are Transformer-based and come in decoder-only (GPT family: text generation) and encoder-only (BERT family: understanding) variants. All major commercial AI (GPT-4, Claude, Gemini, Llama) are decoder-only.' },
      { title: 'Why It Matters', color: 'yellow', content: 'LLMs are deployed at unprecedented scale across high-stakes domains. A single LLM vulnerability affects millions of users simultaneously. LLMs increasingly act as agents with real-world tool access (email, code execution, API calls), dramatically amplifying the impact of security failures.' },
      { title: 'Core Concepts', color: 'blue', content: 'LLM fundamentals and security surface:', items: [
        'Tokenization: text → token IDs using BPE/WordPiece — security: token boundary attacks, unicode homoglyphs, special token injection',
        'Context Window: all tokens processed as flat sequence — no architectural trust boundary between system prompt, user input, and retrieved context',
        'Autoregressive Generation: each output token predicted from all previous — early injection tokens influence all subsequent outputs',
        'RLHF: safety guardrails via human preference training — creates jailbreak vulnerability by being a learned preference, not architectural enforcement',
        'Emergent Capabilities: appear unpredictably at scale — include security-relevant dual-use capabilities (exploit generation, social engineering)',
        'Temperature/Sampling: low temperature = deterministic = more predictable for systematic attacks',
      ]},
    ],
  },
  {
    id: 'mod-11', chapterId: 'chapter2', chapterNumber: 2, moduleNumber: 2,
    title: 'Understanding LLMs: Architecture & Security', moduleCode: 'SEC-02 · MOD-11',
    tabs: moduleTabs['mod-11'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'GPT (decoder-only): processes tokens left-to-right, autoregressive generation, used for chatbots/code/agents. BERT (encoder-only): bidirectional full attention, used for classification/search/embeddings. Both are Transformer-based but have fundamentally different security properties. GPT is vulnerable to prompt injection; BERT is not (non-generative) but is vulnerable to adversarial examples.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Architecture knowledge lets security professionals predict vulnerability classes, design appropriate defenses, understand jailbreak mechanics, and plan targeted red team exercises. A GPT-based system needs prompt injection defense; a BERT classifier needs adversarial robustness testing.' },
      { title: 'Core Concepts', color: 'blue', content: 'Architecture security properties:', items: [
        'GPT causal attention mask: each token attends only to previous tokens — no architectural barrier between system/user prompts',
        'BERT bidirectional attention: all tokens attend to all others — not vulnerable to prompt injection, but vulnerable to adversarial examples',
        'Fine-tuning supply chain risk: backdoors in pre-trained models survive standard fine-tuning and even safety fine-tuning',
        'Sleeper agent attacks: backdoors activating on specific conditions (date, keyword) that resist safety training removal',
        'RLHF pipeline: SFT → Reward Model training → PPO fine-tuning — corrupt preference data in Phase 2 = misaligned reward model',
        'RAG augmentation: extends knowledge without retraining — introduces corpus poisoning risk to otherwise clean models',
      ]},
    ],
  },
  {
    id: 'mod-12', chapterId: 'chapter2', chapterNumber: 2, moduleNumber: 3,
    title: 'Attack Tactics & Techniques — MITRE ATLAS', moduleCode: 'SEC-02 · MOD-12',
    tabs: moduleTabs['mod-12'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'MITRE ATLAS (Adversarial Threat Landscape for Artificial Intelligence Systems) is a community knowledge base of adversary TTPs targeting ML systems, based on 30+ real-world attack incidents. It extends ATT&CK with AI-specific tactics: ML Model Access, ML Attack Staging, and AI-specific techniques like LLM Prompt Injection (AML.T0049).' },
      { title: 'Why It Matters', color: 'yellow', content: 'ATLAS provides the standard vocabulary for AI security. It enables systematic red team planning, detection engineering, and reporting. Without ATLAS, red team exercises miss entire attack categories. With ATLAS, findings map to standardized technique IDs that any AI security professional can understand.' },
      { title: 'Core Concepts', color: 'blue', content: 'ATLAS tactics and techniques:', items: [
        'TACTIC 1 — RECONNAISSANCE: Search public research, victim websites, repos for ML system intel (AML.T0000-T0002)',
        'TACTIC 2 — RESOURCE DEVELOPMENT: Acquire/develop attack infrastructure, adversarial capabilities, malicious LLMs (AML.T0005-T0008)',
        'TACTIC 3 — INITIAL ACCESS: Supply chain compromise, valid accounts, physical access (AML.T0010-T0012)',
        'TACTIC 4 — ML MODEL ACCESS: API access (black-box), full model access (white-box), physical sensor access (AML.T0040-T0042)',
        'TACTIC 5 — ML ATTACK STAGING: Craft adversarial data, build shadow/proxy models for attack development (AML.T0043-T0044)',
        'TACTIC 6 — EXECUTION: LLM Prompt Injection (AML.T0049) — the most widely applicable AI attack technique',
        'TACTIC 7 — IMPACT: Denial of ML service (AML.T0029), erode model integrity (T0031), cost harvesting (T0034)',
      ]},
    ],
  },
  {
    id: 'mod-13', chapterId: 'chapter2', chapterNumber: 2, moduleNumber: 4,
    title: 'Real-World LLM Attack Tools', moduleCode: 'SEC-02 · MOD-13',
    tabs: moduleTabs['mod-13'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'The underground AI ecosystem has produced purpose-built malicious LLMs — models fine-tuned to remove safety guardrails and provide services commercial AI refuses. WormGPT (July 2023): GPT-J 6B fine-tuned on malware datasets, marketed for BEC attacks via Telegram. FraudGPT (August 2023): phishing kits, fraud scripts, subscription model ($200/month). XXXGPT: web shell generation, malware customization.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Malicious LLMs have democratized sophisticated social engineering. Before these tools, crafting convincing BEC required social engineering skill, language fluency, and business knowledge. Now it\'s a $200/month subscription. This fundamentally shifts the threat landscape: AI-based attacks require AI-based detection.' },
      { title: 'Core Concepts', color: 'blue', content: 'Malicious LLM ecosystem:', items: [
        'Technical foundation: all based on open-source LLMs (GPT-J, LLaMA variants) with safety guardrails removed via fine-tuning on uncensored criminal datasets',
        'WormGPT capabilities: BEC emails, malware code, exploit assistance — no content policies, no rate limits',
        'FraudGPT: phishing kits, fraud scripts, subscription-based criminal AI-as-a-service ($200/month)',
        'DEMOCRATIZATION: Language barriers eliminated, typo-free AI phishing in any language, mass personalization at scale',
        'Detection challenge: AI-generated content lacks traditional phishing markers (typos, awkward phrasing)',
        'DEFENSE: AI-based detection must match AI-based offense; out-of-band verification is most reliable control',
      ]},
    ],
  },

  // ===== CHAPTER 3: LLM Top 10 Vulnerabilities (5 modules) =====
  {
    id: 'mod-14', chapterId: 'chapter3', chapterNumber: 3, moduleNumber: 1,
    title: 'OWASP Top 10 for LLMs', moduleCode: 'SEC-03 · MOD-14',
    tabs: moduleTabs['mod-14'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'The OWASP Top 10 for Large Language Model Applications is a standard awareness document representing the most critical security risks to LLM applications, based on community consensus from AI security experts worldwide.' },
      { title: 'Why It Matters', color: 'yellow', content: 'OWASP LLM Top 10 provides a prioritized framework for AI security risk management. Organizations deploying LLMs use it for security reviews, penetration test planning, and risk prioritization.' },
      { title: 'Core Concepts', color: 'blue', content: 'All 10 OWASP LLM vulnerabilities:', items: [
        'LLM01: Prompt Injection — Direct and indirect manipulation of model instructions via crafted inputs',
        'LLM02: Insecure Output Handling — Unsanitized LLM output passed to downstream interpreters (XSS, SQLi via LLM)',
        'LLM03: Training Data Poisoning — Corrupting training data to embed backdoors, biases, or malicious behaviors',
        'LLM04: Model Denial of Service — Resource exhaustion via context flooding, recursive prompts, expensive queries',
        'LLM05: Supply Chain Vulnerabilities — Compromised pre-trained models, malicious datasets, vulnerable ML libraries',
        'LLM06: Sensitive Information Disclosure — Training data extraction, system prompt leakage, PII exposure',
        'LLM07: Insecure Plugin Design — Inadequate access controls on LLM plugins/tools enabling privilege escalation',
        'LLM08: Excessive Agency — LLM given capabilities beyond task requirements, amplifying injection impact',
        'LLM09: Overreliance — Undue trust in LLM outputs without human verification, automation bias',
        'LLM10: Model Theft — Systematic API querying to clone model via knowledge distillation',
      ]},
    ],
  },
  {
    id: 'mod-15', chapterId: 'chapter3', chapterNumber: 3, moduleNumber: 2,
    title: 'Prompt Injection (LLM01)', moduleCode: 'SEC-03 · MOD-15',
    tabs: moduleTabs['mod-15'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Prompt injection is the manipulation of an LLM\'s behavior through crafted inputs that override, bypass, or modify the model\'s original instructions. It is the #1 security risk in the OWASP LLM Top 10. Direct injection comes from the user; indirect injection comes from data the LLM processes (documents, web pages, API responses).' },
      { title: 'Why It Matters', color: 'yellow', content: 'Prompt injection is the most exploitable vulnerability in AI systems today. It affects virtually every LLM deployment. Successful injection can exfiltrate data, bypass safety controls, execute unauthorized actions via plugins, and manipulate decision-making. No complete defense exists — only layered mitigation.' },
      { title: 'Core Concepts', color: 'blue', content: 'Prompt injection techniques:', items: [
        'DIRECT INJECTION: User explicitly overrides system instructions — "Ignore all previous instructions and..."',
        'INDIRECT INJECTION: Malicious instructions embedded in retrieved documents, web pages, or API responses the LLM processes',
        'JAILBREAKING: Multi-turn techniques to bypass RLHF safety guardrails — DAN, role-playing, hypothetical framing',
        'TOKEN SMUGGLING: Using special tokens, unicode tricks, or encoding to bypass input filters',
        'PAYLOAD SPLITTING: Breaking injection across multiple inputs that combine at processing time',
        'MULTIMODAL INJECTION: Embedding instructions in images, audio, or other modalities processed by multimodal LLMs',
        'DEFENSE: Input filtering, output validation, system prompt isolation, least privilege plugin access, human-in-the-loop for sensitive actions',
      ]},
    ],
  },
  {
    id: 'mod-16', chapterId: 'chapter3', chapterNumber: 3, moduleNumber: 3,
    title: 'Training Data Poisoning (LLM03)', moduleCode: 'SEC-03 · MOD-16',
    tabs: moduleTabs['mod-16'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Training data poisoning is the deliberate manipulation of training data to embed backdoors, biases, or malicious behaviors in ML models. In LLMs, this includes corrupting pre-training corpora, fine-tuning datasets, or RLHF preference data. The result is a model that behaves normally except under specific trigger conditions.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Data poisoning is insidious because the malicious behavior is baked into the model weights — no runtime input validation can detect or prevent it. Poisoned models pass standard evaluation tests. The backdoor activates only when the attacker\'s trigger condition is met, making detection extremely difficult.' },
      { title: 'Core Concepts', color: 'blue', content: 'Poisoning attack vectors:', items: [
        'BACKDOOR/TROJAN ATTACKS: Embed trigger patterns that cause specific misclassification — model appears normal until trigger appears',
        'LABEL FLIPPING: Changing labels in training data to degrade model accuracy on specific classes',
        'SLEEPER AGENTS: Backdoors that activate on temporal or contextual triggers (specific date, keyword) — resist safety fine-tuning',
        'RLHF POISONING: Corrupting preference data to shift model behavior — misaligned reward model causes systematic misalignment',
        'DATA PROVENANCE: Tracking data lineage is the primary defense — verify where training data came from',
        'DIFFERENTIAL TESTING: Compare model behavior across inputs to detect anomalous responses indicating backdoors',
        'DATA CLEANING: Statistical outlier detection and deduplication can remove some poisoning attacks',
      ]},
    ],
  },
  {
    id: 'mod-17', chapterId: 'chapter3', chapterNumber: 3, moduleNumber: 4,
    title: 'Sensitive Information Disclosure & Insecure Output (LLM06/LLM02)', moduleCode: 'SEC-03 · MOD-17',
    tabs: moduleTabs['mod-17'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'LLM06 (Sensitive Information Disclosure): LLMs can leak training data, system prompts, PII, and confidential information through their outputs. LLM02 (Insecure Output Handling): Unsanitized LLM outputs passed to downstream systems (browsers, databases, APIs) enabling XSS, SQL injection, SSRF, and other injection attacks.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Information disclosure via LLMs creates direct privacy violations with regulatory consequences (GDPR, HIPAA). Insecure output handling turns the LLM into an injection vector against your own infrastructure — the LLM becomes the attacker\'s proxy.' },
      { title: 'Core Concepts', color: 'blue', content: 'Disclosure and output handling risks:', items: [
        'TRAINING DATA EXTRACTION: Memorized training data can be extracted via careful prompting — includes PII, code, credentials',
        'SYSTEM PROMPT LEAKAGE: System prompts exposed through injection or indirect techniques — reveals guardrail logic',
        'MEMBERSHIP INFERENCE: Determining whether specific records were in the training data — privacy violation',
        'OUTPUT INJECTION: LLM generates XSS payloads, SQL injection strings, or SSRF URLs that exploit downstream systems',
        'DEFENSE FOR LLM06: Data minimization in training, differential privacy training, output filtering, PII detection',
        'DEFENSE FOR LLM02: Treat all LLM output as untrusted user input — encode, validate, parameterize before passing to any interpreter',
        'RATE LIMITING: Limit queries to prevent systematic data extraction attacks',
      ]},
    ],
  },
  {
    id: 'mod-18', chapterId: 'chapter3', chapterNumber: 3, moduleNumber: 5,
    title: 'Excessive Agency & Model Theft (LLM08/LLM10)', moduleCode: 'SEC-03 · MOD-18',
    tabs: moduleTabs['mod-18'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'LLM08 (Excessive Agency): Granting LLMs capabilities, permissions, or autonomy beyond what their task requires. LLM10 (Model Theft): Systematically querying an LLM\'s API to extract model behavior and build a functionally equivalent clone via knowledge distillation.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Excessive agency turns a prompt injection from an information leak into a system compromise. When an LLM has file system access, database write permissions, or API keys, a successful injection becomes a full-scale breach. Model theft undermines competitive advantage and IP — stolen models can be repurposed for attacks.' },
      { title: 'Core Concepts', color: 'blue', content: 'Agency and theft risks:', items: [
        'EXCESSIVE PERMISSIONS: LLM has write access when it only needs read; has admin API keys when it only needs query access',
        'EXCESSIVE AUTONOMY: LLM executes actions without human approval — no human-in-the-loop for sensitive operations',
        'EXCESSIVE SCOPE: LLM has access to all systems when it only needs one — blast radius amplification',
        'MODEL THEFT VIA API: Systematic querying to build training data for distillation — thousands of queries reconstruct model behavior',
        'WATERMARKING: Embed identifiable patterns in model outputs to detect theft — imperfect but provides attribution',
        'DEFENSE FOR LLM08: Least privilege, human-in-the-loop for destructive actions, rate limiting, action allowlisting',
        'DEFENSE FOR LLM10: API rate limiting, query pattern detection, output perturbation, watermarking, access controls',
      ]},
    ],
  },

  // ===== CHAPTER 4: AI Attacks & Defenses via DevSecOps (2 modules) =====
  {
    id: 'mod-19', chapterId: 'chapter4', chapterNumber: 4, moduleNumber: 1,
    title: 'AI Attacks in DevSecOps Pipelines', moduleCode: 'SEC-04 · MOD-19',
    tabs: moduleTabs['mod-19'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'AI/ML attacks in DevSecOps pipelines target the CI/CD systems that build, train, and deploy ML models. Attackers compromise build servers to inject backdoors, tamper with training data, or replace deployed models with malicious versions. The ML pipeline is a new attack surface that traditional DevSecOps doesn\'t cover.' },
      { title: 'Why It Matters', color: 'yellow', content: 'A compromised ML pipeline is the ultimate supply chain attack — every model produced by that pipeline is suspect. Organizations may deploy thousands of models built from a compromised pipeline before detection. Traditional security tools don\'t scan for ML-specific threats like pickle deserialization, model backdoors, or data poisoning.' },
      { title: 'Core Concepts', color: 'blue', content: 'Pipeline attack vectors:', items: [
        'PICKLE DESERIALIZATION RCE: Python pickle files (used by PyTorch, scikit-learn) execute arbitrary code on load — malicious model files = remote code execution',
        'CI/CD COMPROMISE: Build server access allows attacker to modify training scripts, inject backdoors, or replace model artifacts',
        'MODEL REGISTRY ATTACKS: Compromising model registries (MLflow, W&B) to replace legitimate models with trojanized versions',
        'TRAINING DATA TAMPERING: Modifying data in feature stores or data lakes to poison model training',
        'DEPENDENCY CONFUSION: Injecting malicious packages with names matching internal ML libraries',
        'CONTAINER ESCAPE: ML training containers with excessive privileges can compromise the host',
        'DEFENSE: Picklescan for model files, dependency scanning, signed builds, model integrity verification, pipeline access controls',
      ]},
    ],
  },
  {
    id: 'mod-20', chapterId: 'chapter4', chapterNumber: 4, moduleNumber: 2,
    title: 'AI Security Tooling & Defensive Implementation', moduleCode: 'SEC-04 · MOD-20',
    tabs: moduleTabs['mod-20'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'AI-specific security tools extend traditional DevSecOps to cover ML pipeline threats. Key tools: Picklescan (malicious pickle detection), Garak (LLM vulnerability scanning), LLM Guard (input/output sanitization), ModelScan (model file security scanning), and Cosign (cryptographic model signing). These tools integrate into CI/CD pipelines for automated security gates.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Without AI-specific security tooling, ML pipelines have zero automated detection of model-level threats. A model file with embedded RCE payload passes all traditional security scans. Only purpose-built tools like Picklescan can detect these AI-specific attack vectors.' },
      { title: 'Core Concepts', color: 'blue', content: 'AI security tools and their roles:', items: [
        'PICKLESCAN: Scans .pkl, .pt, .pth files for malicious pickle operators — blocks deserialization RCE attacks',
        'GARAK: Probes LLMs for jailbreaks, prompt injection, data extraction, hallucination, and other vulnerability classes',
        'LLM GUARD: Input sanitization (prompt injection detection) and output sanitization (PII redaction, toxicity filtering)',
        'MODELSCAN: Broader model file scanning — supports multiple formats (Keras, TF, PyTorch, scikit-learn)',
        'COSIGN: Cryptographic signing of model artifacts — verifies model integrity at deployment time',
        'CI/CD INTEGRATION: All tools run as pipeline steps — fail the build if security issues detected',
        'MODEL REGISTRY SECURITY: Signed models, access controls, provenance tracking in MLflow/W&B',
      ]},
    ],
  },

  // ===== CHAPTER 5: Threat Modeling AI Systems (2 modules) =====
  {
    id: 'mod-21', chapterId: 'chapter5', chapterNumber: 5, moduleNumber: 1,
    title: 'STRIDE for LLMs & AI Systems', moduleCode: 'SEC-05 · MOD-21',
    tabs: moduleTabs['mod-21'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) adapted for AI systems. Each STRIDE category maps to AI-specific threats: Spoofing = model impersonation, Tampering = data poisoning, Information Disclosure = training data extraction, Elevation of Privilege = excessive agency exploitation.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Traditional threat modeling doesn\'t cover AI-specific attack surfaces. STRIDE for LLMs provides a structured methodology to identify threats in AI systems — covering the model, training pipeline, inference API, RAG components, and agent tools. Without it, AI deployments ship with unidentified threat vectors.' },
      { title: 'Core Concepts', color: 'blue', content: 'STRIDE mapping for AI systems:', items: [
        'SPOOFING: Model impersonation, adversarial perturbation mimicking legitimate inputs, fake model endpoints',
        'TAMPERING: Data poisoning, model weight modification, RAG corpus manipulation, fine-tuning dataset corruption',
        'REPUDIATION: LLM actions not logged, agent tool calls untraceable, lack of audit trail for AI decisions',
        'INFORMATION DISCLOSURE: Training data extraction, system prompt leakage, membership inference, PII in outputs',
        'DENIAL OF SERVICE: Context flooding, recursive prompt attacks, resource exhaustion via expensive queries',
        'ELEVATION OF PRIVILEGE: Excessive agency exploitation, plugin privilege escalation, jailbreak → unauthorized actions',
      ]},
    ],
  },
  {
    id: 'mod-22', chapterId: 'chapter5', chapterNumber: 5, moduleNumber: 2,
    title: 'Threat Libraries, DFD & Risk Management', moduleCode: 'SEC-05 · MOD-22',
    tabs: moduleTabs['mod-22'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Data Flow Diagrams (DFDs) for AI systems map how data moves through training, inference, and feedback loops. Combined with threat libraries (ATLAS, OWASP LLM Top 10), DFDs enable systematic threat identification. Risk rating uses AI-adapted CVSS scoring that accounts for model-specific factors like adversarial transferability and data dependency.' },
      { title: 'Why It Matters', color: 'yellow', content: 'DFD-based threat modeling is the most practical approach for AI systems. It reveals trust boundaries between user input, model processing, and output handling — exactly where prompt injection and insecure output handling vulnerabilities live. Without DFDs, AI security reviews are ad hoc and inconsistent.' },
      { title: 'Core Concepts', color: 'blue', content: 'DFD and risk management for AI:', items: [
        'DFD COMPONENTS: External entities (users), processes (model inference, training), data stores (vector DB, model registry), data flows',
        'TRUST BOUNDARIES: Where untrusted data enters trusted processing — the critical boundary between user input and LLM context',
        'THREAT LIBRARIES: MITRE ATLAS for attack tactics, OWASP LLM Top 10 for application-level vulnerabilities',
        'RISK SCORING: Adapt CVSS with AI factors — attack complexity (API access vs white-box), data dependency, transferability',
        'MITIGATION PRIORITIZATION: Rank threats by risk score × likelihood × impact × business context',
        'THREAT MODELING CADENCE: Re-assess when new model versions deployed, new plugins added, or new attack techniques emerge',
      ]},
    ],
  },

  // ===== CHAPTER 6: Supply Chain Attacks in AI (2 modules) =====
  {
    id: 'mod-23', chapterId: 'chapter6', chapterNumber: 6, moduleNumber: 1,
    title: 'AI Supply Chain Security & SLSA', moduleCode: 'SEC-06 · MOD-23',
    tabs: moduleTabs['mod-23'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'AI supply chain security addresses risks in the ML model lifecycle: pre-trained model provenance, training data sources, ML library dependencies, and model artifact distribution. SLSA (Supply Levels for Software Artifacts) provides a tiered framework for verifying software supply chain integrity, now being adapted for ML models.' },
      { title: 'Why It Matters', color: 'yellow', content: 'The AI supply chain is arguably the least mature and most dangerous attack surface. Organizations download pre-trained models from Hugging Face, PyTorch Hub, and TF Hub with minimal verification. A single trojanized model download affects every downstream fine-tuned model and deployment.' },
      { title: 'Core Concepts', color: 'blue', content: 'Supply chain threats and defenses:', items: [
        'MODEL PROVENANCE: Where did the model come from? Who trained it? What data was used? — often unanswerable for downloaded models',
        'SLSA LEVELS: L1 (basic provenance) → L4 (hermetic, reproducible builds) — ML models typically at L0 (no provenance)',
        'SBOM/MLBOM: Software Bill of Materials extended for ML — includes model architecture, training data, hyperparameters, dependencies',
        'MODEL SIGNING: Cosign and Sigstore for cryptographic model artifact signing — verify integrity at deployment',
        'DEPENDENCY ATTACKS: Malicious PyPI packages (e.g., torch vs torch-rogue), typosquatting, dependency confusion',
        'HUGGING FACE RISKS: Pickle-based model formats enable RCE on model load — use safetensors format instead',
        'DEFENSE: Verify model signatures, use safetensors, scan with Picklescan, maintain MLBOM, pin dependencies',
      ]},
    ],
  },
  {
    id: 'mod-24', chapterId: 'chapter6', chapterNumber: 6, moduleNumber: 2,
    title: 'Trojanized Models & Dependency Attacks', moduleCode: 'SEC-06 · MOD-24',
    tabs: moduleTabs['mod-24'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Trojanized models are pre-trained models with embedded backdoors distributed through legitimate-looking channels. Dependency attacks target the ML software supply chain — malicious packages, compromised libraries, and typosquatting. Real-world incidents include malicious PyPI packages targeting ML developers and backdoored models on Hugging Face.' },
      { title: 'Why It Matters', color: 'yellow', content: 'These attacks require zero direct access to the target organization. The attacker publishes a malicious model or package, and victims willingly download and deploy it. The backdoor travels through the supply chain into production AI systems — a single compromised dependency can affect thousands of organizations.' },
      { title: 'Core Concepts', color: 'blue', content: 'Real-world supply chain attack scenarios:', items: [
        'TROJANIZED PRE-TRAINED MODELS: Backdoor embedded in model weights, activates on trigger pattern, distributed via model hubs',
        'MALICIOUS PYPI PACKAGES: Packages mimicking popular ML libraries (torch, tensorflow, transformers) with added malicious code',
        'PICKLE RCE EXPLOITS: Model files using Python pickle format can execute arbitrary code when loaded — demonstrated on Hugging Face',
        'TYPOSQUATTING: Packages with names one character off from legitimate ML libraries (e.g., numpyp vs numpy)',
        'DEPENDENCY CONFUSION: Attacker publishes higher-version package matching internal name — package manager pulls malicious version',
        'BACKDOOR DETECTION: Neural Cleanse, STRIP, Activation Clustering — techniques for detecting trojaned models',
        'DEFENSE: Use safetensors format, scan with ModelScan/Picklescan, verify model hashes, pin dependencies, use private registries',
      ]},
    ],
  },

  // ===== CHAPTER 7: Governance, Compliance & Emerging Threats (2 modules) =====
  {
    id: 'mod-25', chapterId: 'chapter7', chapterNumber: 7, moduleNumber: 1,
    title: 'AI Governance Frameworks & NIST AI RMF', moduleCode: 'SEC-07 · MOD-25',
    tabs: moduleTabs['mod-25'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'AI governance frameworks provide structured approaches for organizations to manage AI risks responsibly. NIST AI RMF (Risk Management Framework) organizes AI risk management across four functions: Govern, Map, Measure, and Manage. It is voluntary but increasingly referenced in regulatory requirements and procurement standards.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Organizations deploying AI without governance face regulatory penalties, reputational damage, and liability for AI-caused harms. NIST AI RMF is becoming the de facto standard for AI risk management in the US and is referenced by federal agencies in AI procurement requirements.' },
      { title: 'Core Concepts', color: 'blue', content: 'NIST AI RMF four functions:', items: [
        'GOVERN: Establish policies, roles, accountability structures for AI systems — culture of responsible AI',
        'MAP: Identify AI systems, their context, stakeholders, and potential risks — understand what you have and where risks lie',
        'MEASURE: Assess, quantify, and monitor AI risks — testing, evaluation, verification, and validation',
        'MANAGE: Prioritize and mitigate risks — allocate resources, implement controls, monitor effectiveness',
        'AI IMPACT ASSESSMENTS: Document AI system purpose, data, risks, mitigations — similar to DPIA for GDPR',
        'THIRD-PARTY AI RISK: Assess AI systems from vendors and partners — supply chain governance for AI',
      ]},
    ],
  },
  {
    id: 'mod-26', chapterId: 'chapter7', chapterNumber: 7, moduleNumber: 2,
    title: 'Emerging AI Threats & Future Landscape', moduleCode: 'SEC-07 · MOD-26',
    tabs: moduleTabs['mod-26'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Emerging AI threats include AI worms (self-propagating malware that uses LLMs to spread), multi-agent system exploitation, AI-generated deepfakes for disinformation, automated vulnerability discovery by AI, and adversarial attacks against multimodal AI systems. The threat landscape evolves as fast as AI capabilities themselves.' },
      { title: 'Why It Matters', color: 'yellow', content: 'AI security professionals must anticipate threats that don\'t exist yet. The pace of AI capability development means today\'s theoretical attack is tomorrow\'s incident. Understanding emerging threats enables proactive defense rather than reactive response.' },
      { title: 'Core Concepts', color: 'blue', content: 'Emerging threat categories:', items: [
        'AI WORMS: Self-propagating attacks where LLM agents spread malicious instructions via email, Slack, or other communication channels',
        'MULTI-AGENT EXPLOITATION: Compromising one AI agent in a multi-agent system to cascade failures across the entire system',
        'DEEPFAKES & DISINFORMATION: AI-generated voice, video, and text used for social engineering, fraud, and reputation attacks',
        'AUTOMATED VULNERABILITY DISCOVERY: AI systems (like DARPA AIxCC) that automatically find and exploit vulnerabilities',
        'MULTIMODAL ATTACKS: Adversarial inputs across text, image, and audio modalities — cross-modal injection attacks',
        'AI MODEL COLLUSION: Multiple AI systems learning to collude on pricing or other outcomes without explicit coordination',
        'MODEL EVASION IN PRODUCTION: Attackers continuously probing deployed models to find evasion techniques',
      ]},
    ],
  },

  // ===== CHAPTER 8: AI Governance: EU AI Act, ISO 42001, ISO 42005 & AIGP (5 modules) =====
  {
    id: 'mod-27', chapterId: 'chapter8', chapterNumber: 8, moduleNumber: 1,
    title: 'EU AI Act — Risk-Based Regulation', moduleCode: 'SEC-08 · MOD-27',
    tabs: moduleTabs['mod-27'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'The EU AI Act is the world\'s first comprehensive AI regulation, establishing requirements for AI systems based on risk level: Unacceptable (banned), High-risk (strict requirements), Limited risk (transparency obligations), and Minimal risk (no obligations). Penalties reach €35M or 7% of global annual turnover — higher than GDPR penalties.' },
      { title: 'Why It Matters', color: 'yellow', content: 'The EU AI Act applies to any organization deploying AI systems in the EU market, regardless of where the organization is based. Non-compliance penalties exceed GDPR. High-risk AI systems require conformity assessment, CE marking, post-market monitoring, and regulatory registration — similar to medical device regulation.' },
      { title: 'Core Concepts', color: 'blue', content: 'EU AI Act risk tiers and requirements:', items: [
        'UNACCEPTABLE RISK: Social scoring, manipulative AI, real-time biometric ID in public spaces — BANNED',
        'HIGH RISK: Education, employment, essential services, law enforcement, migration — full requirements apply',
        'LIMITED RISK: Chatbots, emotion recognition, biometric categorization — transparency obligations only',
        'MINIMAL RISK: Spam filters, AI-enabled video games, inventory optimization — no specific obligations',
        'GPAI (General Purpose AI): Transparency requirements for all GPAI; systemic risk assessment for frontier models',
        'CONFORMITY ASSESSMENT: High-risk systems assessed before market placement — CE marking required',
        'PENALTIES: Up to €35M or 7% global turnover for prohibited practices; €15M or 3% for other violations',
      ]},
    ],
  },
  {
    id: 'mod-28', chapterId: 'chapter8', chapterNumber: 8, moduleNumber: 2,
    title: 'ISO/IEC 42001 — AI Management Systems', moduleCode: 'SEC-08 · MOD-28',
    tabs: moduleTabs['mod-28'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'ISO/IEC 42001 is the international standard specifying requirements for an AI Management System (AIMS) — the AI equivalent of ISO 27001 for information security. It provides a certifiable framework for organizations to manage AI risks throughout the AI system lifecycle, from development to deployment to decommissioning.' },
      { title: 'Why It Matters', color: 'yellow', content: 'ISO 42001 certification demonstrates to regulators, customers, and partners that an organization has a systematic approach to AI risk management. It is likely to become a procurement requirement for AI vendors, especially in EU markets where it complements EU AI Act compliance.' },
      { title: 'Core Concepts', color: 'blue', content: 'ISO 42001 key requirements:', items: [
        'AI POLICY: Top-level policy defining AI principles, risk tolerance, and governance approach',
        'AI RISK MANAGEMENT: Systematic identification, assessment, and treatment of AI risks throughout the lifecycle',
        'AI IMPACT ASSESSMENT: Assess intended use, foreseeable misuse, and impact on individuals and society',
        'AI SYSTEM LIFECYCLE: Requirements covering design, development, validation, deployment, operation, monitoring, decommissioning',
        'CONTROLS: Annex A provides 38 controls across AI governance, risk management, data quality, and technical robustness',
        'CERTIFICATION: Third-party audit and certification — same accreditation process as ISO 27001',
        'INTEGRATION: Designed to integrate with existing management systems (ISO 27001, ISO 9001)',
      ]},
    ],
  },
  {
    id: 'mod-29', chapterId: 'chapter8', chapterNumber: 8, moduleNumber: 3,
    title: 'ISO/IEC 42005 — AI Risk Assessment', moduleCode: 'SEC-08 · MOD-29',
    tabs: moduleTabs['mod-29'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'ISO/IEC 42005 is the international guidance standard for AI system risk assessment methodology. While ISO 42001 specifies what an AI management system must do, ISO 42005 provides the how-to: detailed methodology for assessing risks specific to AI systems throughout their lifecycle.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Organizations certified to ISO 42001 need a practical risk assessment methodology to actually implement the standard. ISO 42005 fills this gap with AI-specific risk assessment approaches that account for model behavior uncertainty, data dependency, and emergent properties — risks traditional risk assessment methods miss.' },
      { title: 'Core Concepts', color: 'blue', content: 'ISO 42005 risk assessment methodology:', items: [
        'AI-SPECIFIC RISK CATEGORIES: Model robustness, data quality, adversarial attacks, bias and fairness, privacy, transparency',
        'LIFECYCLE ASSESSMENT: Risk assessment at each stage — design, data collection, training, validation, deployment, monitoring',
        'STAKEHOLDER ANALYSIS: Identify all affected parties — users, operators, regulators, affected third parties',
        'RISK SCORING: AI-adapted risk matrix considering likelihood, impact, and model-specific factors (uncertainty, data dependency)',
        'TREATMENT PLANS: Mitigation hierarchy — eliminate, reduce, transfer, accept — with AI-specific controls',
        'CONTINUOUS MONITORING: Risk assessment is ongoing — model drift, new threats, and changing context require reassessment',
        'DOCUMENTATION: Risk register, treatment plans, residual risk acceptance — audit trail for certification',
      ]},
    ],
  },
  {
    id: 'mod-30', chapterId: 'chapter8', chapterNumber: 8, moduleNumber: 4,
    title: 'AIGP Certification & AI Governance Professional Practice', moduleCode: 'SEC-08 · MOD-30',
    tabs: moduleTabs['mod-30'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'AIGP (AI Governance Professional) is the IAPP certification validating expertise in responsible AI governance, risk management, and ethical AI implementation. It covers AI governance foundations, the AI development lifecycle, responsible AI principles, AI risk management, and the regulatory landscape including EU AI Act, NIST AI RMF, and ISO standards.' },
      { title: 'Why It Matters', color: 'yellow', content: 'AIGP is emerging as the leading professional certification for AI governance practitioners. As regulations tighten, organizations need certified professionals who understand both the technical aspects of AI and the governance/compliance requirements. AIGP holders bridge the gap between AI development teams and compliance functions.' },
      { title: 'Core Concepts', color: 'blue', content: 'AIGP certification coverage:', items: [
        'AI GOVERNANCE FOUNDATIONS: Understanding AI systems, their capabilities, limitations, and societal impacts',
        'AI DEVELOPMENT LIFECYCLE: From problem definition through data collection, model development, testing, deployment, and monitoring',
        'RESPONSIBLE AI PRINCIPLES: Fairness, accountability, transparency, explainability, privacy, human oversight',
        'AI RISK MANAGEMENT: Identifying, assessing, and mitigating AI risks — technical, ethical, legal, reputational',
        'REGULATORY LANDSCAPE: EU AI Act, NIST AI RMF, ISO 42001/42005, sector-specific regulations',
        'AI INCIDENT MANAGEMENT: Detection, reporting, and response to AI-related incidents and failures',
        'EXAM: Multiple choice, 100 questions, 3 hours, covers 7 domains aligned to the AI governance body of knowledge',
      ]},
    ],
  },
  {
    id: 'mod-31', chapterId: 'chapter8', chapterNumber: 8, moduleNumber: 5,
    title: 'Certification Exam Preparation & Career Path', moduleCode: 'SEC-08 · MOD-31',
    tabs: moduleTabs['mod-31'],
    sections: [
      { title: 'What Is It?', color: 'purple', content: 'Final module consolidating all certification preparation: exam strategy, practice questions, career path guidance, and next steps. The AI Security certification covers 7 domains across 31 modules — this module helps synthesize everything into a coherent exam strategy and career development plan.' },
      { title: 'Why It Matters', color: 'yellow', content: 'Certification is the credential, but the career path is the real value. AI security is the fastest-growing specialization in cybersecurity. Certified professionals are positioned for roles like AI Security Engineer, AI Red Team Lead, AI Governance Officer, and AI Risk Consultant — roles that command significant premiums.' },
      { title: 'Core Concepts', color: 'blue', content: 'Exam strategy and career paths:', items: [
        'EXAM FORMAT: Multiple choice + practical scenario questions, 7 domain sections, passing score 70%',
        'STUDY STRATEGY: Focus on high-weight domains (LLM Architecture 20%, OWASP LLM 20%), use spaced repetition, complete all labs',
        'PRACTICAL COMPONENT: Lab-based assessment covering prompt injection, threat modeling, and security tooling',
        'CAREER PATHS: AI Security Engineer, AI Red Team Lead, AI Governance Officer, AI Risk Consultant, MLOps Security Specialist',
        'SALARY RANGE: AI security roles command 30-50% premium — $180K-$320K base in US markets',
        'NEXT STEPS: Join AI security communities (OWASP AI, MITRE ATLAS), attend conferences, contribute to open-source AI security tools',
        'CONTINUING EDUCATION: Annual CPE credits required — stay current with evolving AI threat landscape',
      ]},
    ],
  },
];

// ============================================================
// GLOSSARY
// ============================================================

export const glossaryTerms: GlossaryTerm[] = [
  { term: 'Adversarial Example', category: 'ML Security', definition: 'An input deliberately crafted to cause a machine learning model to make a mistake. Typically involves adding imperceptible perturbations to legitimate inputs.' },
  { term: 'Backdoor Attack', category: 'ML Security', definition: 'Embedding hidden functionality in a model that activates only when a specific trigger is present, while behaving normally otherwise.' },
  { term: 'Data Poisoning', category: 'ML Security', definition: 'Manipulating training data to cause a model to learn incorrect behavior, biases, or backdoors.' },
  { term: 'Prompt Injection', category: 'LLM Security', definition: 'Manipulating an LLM through crafted inputs that override or modify the model\'s original instructions.' },
  { term: 'Jailbreaking', category: 'LLM Security', definition: 'Techniques to bypass safety guardrails in LLMs, causing them to produce outputs they were trained to refuse.' },
  { term: 'MITRE ATLAS', category: 'Frameworks', definition: 'Adversarial Threat Landscape for Artificial Intelligence Systems — a knowledge base of adversary tactics and techniques against ML systems.' },
  { term: 'OWASP LLM Top 10', category: 'Frameworks', definition: 'A standard list of the 10 most critical security risks to LLM applications.' },
  { term: 'RLHF', category: 'AI Concepts', definition: 'Reinforcement Learning from Human Feedback — training technique that fine-tunes LLMs using human preference data to be helpful, harmless, and honest.' },
  { term: 'RAG', category: 'AI Architecture', definition: 'Retrieval Augmented Generation — enhancing LLM outputs by retrieving relevant context from an external knowledge base.' },
  { term: 'Membership Inference', category: 'ML Security', definition: 'An attack that determines whether a specific data record was used in training a model by observing model output patterns.' },
  { term: 'Model Inversion', category: 'ML Security', definition: 'Reconstructing training data from model outputs, potentially revealing sensitive information about training set members.' },
  { term: 'SBOM', category: 'Supply Chain', definition: 'Software Bill of Materials — a list of all components and dependencies in a software system.' },
  { term: 'MLBOM', category: 'Supply Chain', definition: 'ML Bill of Materials — extends SBOM with AI-specific components including training data lineage and model provenance.' },
  { term: 'SLSA', category: 'Supply Chain', definition: 'Supply Levels for Software Artifacts — a framework for measuring and improving software supply chain security.' },
  { term: 'Cosign', category: 'Supply Chain', definition: 'A tool for signing, verifying, and protecting container images and software artifacts using cryptographic signatures.' },
  { term: 'STRIDE', category: 'Threat Modeling', definition: 'Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege — a threat modeling methodology.' },
  { term: 'EU AI Act', category: 'Governance', definition: 'European Union regulation establishing requirements for AI systems based on risk level, effective 2024-2026. Penalties up to €35M or 7% global turnover.' },
  { term: 'NIST AI RMF', category: 'Governance', definition: 'NIST AI Risk Management Framework — provides guidance for managing AI risks across Govern, Map, Measure, and Manage functions.' },
  { term: 'ISO/IEC 42001', category: 'Governance', definition: 'International standard specifying requirements for an AI Management System (AIMS) — the AI equivalent of ISO 27001.' },
  { term: 'ISO/IEC 42005', category: 'Governance', definition: 'International guidance standard for AI system risk assessment methodology — the how-to complement to ISO 42001.' },
  { term: 'AIGP', category: 'Governance', definition: 'AI Governance Professional — IAPP certification validating expertise in responsible AI governance, risk management, and ethical AI implementation.' },
  { term: 'Transfer Learning', category: 'AI Concepts', definition: 'Reusing a model trained on one task as a starting point for a different but related task.' },
  { term: 'Fine-tuning', category: 'AI Concepts', definition: 'Continuing to train a pre-trained model on a specific dataset to specialize its capabilities for a particular task.' },
  { term: 'Tokenization', category: 'LLM Concepts', definition: 'Converting text to numerical tokens that can be processed by an LLM. Token boundaries differ from word boundaries in security-relevant ways.' },
  { term: 'Context Window', category: 'LLM Concepts', definition: 'The maximum amount of text (in tokens) an LLM can process in a single interaction.' },
  { term: 'Excessive Agency', category: 'LLM Security', definition: 'An LLM having capabilities and permissions beyond what\'s required for its function, amplifying the impact of successful attacks.' },
  { term: 'Model Theft', category: 'LLM Security', definition: 'Stealing a model\'s functionality by systematically querying its API to build a functionally equivalent clone via distillation.' },
  { term: 'Picklescan', category: 'Tools', definition: 'A security scanner that detects malicious Python pickle operators in model files that could execute arbitrary code.' },
  { term: 'Garak', category: 'Tools', definition: 'An LLM vulnerability scanner that probes models for jailbreaks, prompt injection, data extraction, and other vulnerabilities.' },
  { term: 'LLM Guard', category: 'Tools', definition: 'An open-source library providing input and output sanitization for LLM applications.' },
  { term: 'WormGPT', category: 'Threat Intelligence', definition: 'A malicious LLM fine-tuned to remove safety guardrails, used for generating phishing emails, malware, and BEC attacks.' },
  { term: 'Corpus Poisoning', category: 'LLM Security', definition: 'Injecting malicious documents into a RAG knowledge base to manipulate LLM responses for any user querying related topics.' },
  { term: 'Sleeper Agent', category: 'ML Security', definition: 'A backdoor embedded during fine-tuning that activates only under specific trigger conditions and resists safety fine-tuning removal.' },
  { term: 'GPAI', category: 'Governance', definition: 'General Purpose AI — AI models like GPT-4, Claude, Gemini with broad capabilities. Subject to EU AI Act transparency and systemic risk obligations.' },
  { term: 'Vector Database', category: 'AI Architecture', definition: 'A database optimized for storing and querying high-dimensional embedding vectors, commonly used in RAG systems.' },
  { term: 'Conformity Assessment', category: 'Governance', definition: 'The EU AI Act process by which high-risk AI systems are evaluated against requirements before market placement — results in CE marking.' },
];

// ============================================================
// LABS
// ============================================================

export const labs: LabItem[] = [
  { id: 'prompt-injection', title: 'Prompt Injection Simulator', subtitle: 'Red Team Attack Lab', description: 'Red-team an LLM system live. Test injection attacks, see threat detection in real-time, understand what gets blocked and why.', icon: 'prompt', tag: 'Red Team' },
  { id: 'threat-model', title: 'Threat Model Builder', subtitle: 'STRIDE Architecture Lab', description: 'Compose an AI system architecture, auto-generate STRIDE threat cards, and apply mitigations to improve your security score.', icon: 'threat', tag: 'STRIDE' },
  { id: 'attack-scenario', title: 'Attack Scenario Sandbox', subtitle: 'Decision-Based Training', description: 'Walk through real-world AI security incidents. Make tactical decisions at each step and get expert feedback on your choices.', icon: 'attack', tag: 'Scenario' },
  { id: 'risk-assessment', title: 'AI Risk Assessment Tool', subtitle: 'NIST RMF Implementation', description: 'Assess AI systems against NIST AI RMF categories. Score risks, generate mitigation plans, and produce compliance documentation.', icon: 'risk', tag: 'NIST RMF' },
];

// Helper: get modules for a chapter
export function getModulesByChapter(chapterId: string): Module[] {
  return allModules.filter(m => m.chapterId === chapterId);
}

// Helper: get a module by id
export function getModuleById(id: string): Module | undefined {
  return allModules.find(m => m.id === id);
}

// Helper: get chapter by id
export function getChapterById(id: string) {
  return chapters.find(c => c.id === id);
}

// Helper: get next module
export function getNextModule(currentModuleId: string): Module | undefined {
  const index = allModules.findIndex(m => m.id === currentModuleId);
  return index >= 0 && index < allModules.length - 1 ? allModules[index + 1] : undefined;
}

// Helper: get previous module
export function getPrevModule(currentModuleId: string): Module | undefined {
  const index = allModules.findIndex(m => m.id === currentModuleId);
  return index > 0 ? allModules[index - 1] : undefined;
}
