export const SERVICES_SITE = {
  name: 'Setica Services',
  brand: 'Setica',
  url: 'https://services.setica.in',
  mainSiteUrl: 'https://setica.in',
  email: 'lingamvamshikrishnareddy@gmail.com',
  supportEmail: 'services@setica.in',
} as const;

export interface ServiceOffering {
  id: string;
  phase?: string;
  title: string;
  icon: string;
  category: 'ai-engineering' | 'product-development';
  description: string;
  features: string[];
}

export interface PricingPackage {
  id: string;
  name: string;
  priceUSD: number;
  billingUnit: 'project' | 'month';
  description: string;
  features: string[];
  popular: boolean;
  ctaLabel: string;
}

export type PricingCategory = 'ai' | 'development' | 'maintenance';

export const AI_DELIVERY_PIPELINE = [
  {
    step: '01',
    title: 'Data Prep & Cleaning',
    summary:
      'Audit raw corpora, deduplicate, redact PII, balance domain distributions, and generate verified instruction/preference pairs.',
  },
  {
    step: '02',
    title: 'Pre & Post-Training',
    summary:
      'Continued pre-training on proprietary knowledge, SFT fine-tuning, and DPO/RLHF alignment with automated evals.',
  },
  {
    step: '03',
    title: 'Model Deployment',
    summary:
      'Quantization (FP8/AWQ), vLLM/TensorRT-LLM serving, GPU cluster sizing, VPC isolation, and latency optimization.',
  },
  {
    step: '04',
    title: 'Forward Deployment Engineers',
    summary:
      'Embedded AI engineers integrating models directly into your enterprise ERP, CRM, and production workflows.',
  },
] as const;

export const AI_SERVICES: ServiceOffering[] = [
  {
    id: 'ai-data-prep',
    phase: 'PHASE 01 · DATA ENGINEERING',
    title: 'AI Data Prep & Cleaning',
    icon: 'fas fa-database',
    category: 'ai-engineering',
    description:
      'End-to-end dataset curation and sanitization before training so your models learn from clean, high-signal, compliant data.',
    features: [
      'Automated deduplication & near-duplicate filtering (MinHash / semantic)',
      'PII scrubbing, compliance redaction & license auditing',
      'Multimodal parsing (PDFs, tables, logs, codebases, audio transcripts)',
      'Synthetic data generation & quality scoring pipelines',
      'Instruction, SFT & RLHF/DPO preference-pair formatting',
    ],
  },
  {
    id: 'pre-post-training',
    phase: 'PHASE 02 · TRAINING LIFECYCLE',
    title: 'Pre-Training & Post-Training Services',
    icon: 'fas fa-layer-group',
    category: 'ai-engineering',
    description:
      'Full-lifecycle model training from domain-adaptive continued pre-training to post-training alignment, safety tuning, and evals.',
    features: [
      'Continued pre-training (CPT) on private enterprise knowledge',
      'Post-training alignment via SFT, DPO, and reward modeling',
      'Reasoning, structured tool-use & agentic trajectory tuning',
      'Automated hallucination & regression evaluation harnesses',
      'Red-teaming, guardrail calibration & safety benchmarking',
    ],
  },
  {
    id: 'ai-fine-tuning',
    phase: 'PHASE 03 · ADAPTATION',
    title: 'AI Model Fine-Tuning & Custom Agents',
    icon: 'fas fa-brain',
    category: 'ai-engineering',
    description:
      'Adapt open-weights or frontier SLMs/LLMs to your exact domain tone, accuracy targets, and latency budget with RAG and tool calling.',
    features: [
      'LoRA, QLoRA & full-parameter SLM/LLM fine-tuning',
      'Domain-specific RAG & hybrid vector/keyword retrieval',
      'Function-calling & multi-step AI agent orchestration',
      'Knowledge distillation from frontier models to fast edge SLMs',
      'Deterministic JSON/schema output enforcement',
    ],
  },
  {
    id: 'model-deployment',
    phase: 'PHASE 04 · INFRASTRUCTURE',
    title: 'AI Model Deployment Assistance',
    icon: 'fas fa-server',
    category: 'ai-engineering',
    description:
      'Take models reliably from notebook checkpoints to high-throughput, low-latency production inference on cloud GPUs or private VPCs.',
    features: [
      'Serving stack setup (vLLM, TGI, TensorRT-LLM, Triton)',
      'Model quantization & compression (FP8, AWQ, INT4, GGUF)',
      'Multi-GPU autoscaling, KV-cache tuning & batching',
      'Private VPC, hybrid cloud & air-gapped on-premise rollout',
      'Observability, token-cost tracking & failover routing',
    ],
  },
  {
    id: 'forward-deployment-engineers',
    phase: 'PHASE 05 · EMBEDDED DELIVERY',
    title: 'Forward Deployment Engineer (FDE) Services',
    icon: 'fas fa-user-astronaut',
    category: 'ai-engineering',
    description:
      'Senior AI engineers embedded directly with your product and engineering teams to ship real production workflows in weeks, not quarters.',
    features: [
      'Dedicated embedded FDEs working inside your codebase & Slack',
      'Rapid prototyping-to-production integration with ERPs, CRMs & APIs',
      'Live latency debugging, prompt/eval iteration & telemetry setup',
      'Custom internal copilots, document automation & decision engines',
      'Hands-on training & smooth handoff to your internal engineers',
    ],
  },
  {
    id: 'enterprise-ai',
    phase: 'PHASE 06 · ENTERPRISE SCALE',
    title: 'Enterprise AI Architecture & Managed Ops',
    icon: 'fas fa-building',
    category: 'ai-engineering',
    description:
      'Comprehensive enterprise AI delivery covering architecture, governance, custom model pipelines, and SLA-backed operations.',
    features: [
      'Enterprise AI readiness audit & high-ROI use-case roadmap',
      'Zero-data-retention architectures & RBAC access controls',
      'Multi-model gateway with cost caps, audit logs & guardrails',
      'Continuous post-deployment drift monitoring & re-tuning',
      'Executive KPI reporting & dedicated SLA support',
    ],
  },
];

export const PRODUCT_SERVICES: ServiceOffering[] = [
  {
    id: 'mobile-app-dev',
    title: 'Mobile App Development',
    icon: 'fas fa-mobile-alt',
    category: 'product-development',
    description:
      'Cross-platform mobile applications built with React Native for seamless iOS and Android experiences.',
    features: [
      'React Native development',
      'Native performance optimization',
      'Cross-platform compatibility',
      'App Store & Play Store deployment',
      'Push notifications & AI feature integration',
    ],
  },
  {
    id: 'web-dev-pwa',
    title: 'Web Development & PWA',
    icon: 'fas fa-code',
    category: 'product-development',
    description:
      'Modern web applications with MERN stack, TypeScript, and Next.js optimized for performance, AI workflows, and SEO.',
    features: [
      'MERN Stack (MongoDB, Express, React, Node.js)',
      'TypeScript & Next.js',
      'Progressive Web Apps (PWA)',
      'AI-powered search & SEO optimization',
      'Responsive & accessible design',
    ],
  },
  {
    id: 'lead-crm',
    title: 'Lead Collection & CRM Automation',
    icon: 'fas fa-users',
    category: 'product-development',
    description:
      'Comprehensive lead generation systems with AI qualification, CRM integration, and automated workflows.',
    features: [
      'Custom lead capture & qualification pipelines',
      'CRM integration & workflow automation',
      'AI lead scoring & routing',
      'Email & lifecycle automation',
      'Analytics & conversion tracking',
    ],
  },
  {
    id: 'multi-platform-marketing',
    title: 'Multi-Platform Marketing',
    icon: 'fas fa-bullhorn',
    category: 'product-development',
    description:
      'Strategic marketing campaigns across Instagram, Reddit, X (Twitter), WeChat, and LinkedIn.',
    features: [
      'Instagram marketing & growth',
      'Reddit community engagement',
      'X (Twitter) strategy & automation',
      'LinkedIn B2B outreach',
      'Comprehensive analytics dashboard',
    ],
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    icon: 'fas fa-film',
    category: 'product-development',
    description:
      'Professional video editing services with cinematic effects, color grading, and seamless transitions for engaging content.',
    features: [
      'Professional video editing & cutting',
      'Color correction & grading',
      'Motion graphics & visual effects',
      'Audio enhancement & sound design',
      'Social media optimization',
    ],
  },
  {
    id: 'animated-launch-videos',
    title: 'Animated Launch Videos',
    icon: 'fas fa-play-circle',
    category: 'product-development',
    description:
      'Eye-catching animated launch videos that captivate your audience and effectively communicate your product value.',
    features: [
      '2D & 3D animation production',
      'Product showcase animations',
      'Explainer & AI demo videos',
      'Custom character design',
      'Professional voiceover integration',
    ],
  },
];

export const PRICING_PACKAGES: Record<PricingCategory, PricingPackage[]> = {
  ai: [
    {
      id: 'ai-data-finetune',
      name: 'AI Data Prep & Fine-Tuning',
      priceUSD: 2499,
      billingUnit: 'project',
      description: 'Data Cleaning + Model Adaptation',
      features: [
        'Raw dataset audit, deduplication & PII scrubbing',
        'Structured SFT / preference-pair dataset formatting',
        'LoRA or QLoRA fine-tuning on your domain corpus',
        'Automated benchmark & hallucination evaluation report',
        'RAG integration & prompt optimization',
        '2-4 Week Delivery with weights & pipeline handoff',
      ],
      popular: false,
      ctaLabel: 'Book AI Sprint',
    },
    {
      id: 'ai-train-deploy',
      name: 'Pre/Post-Training & Deployment',
      priceUSD: 4999,
      billingUnit: 'project',
      description: 'End-to-End Model Engineering',
      features: [
        'Full data prep, cleaning & synthetic data augmentation',
        'Continued pre-training + post-training alignment (SFT/DPO)',
        'Quantization (FP8/AWQ) & vLLM/TensorRT-LLM deployment',
        'Autoscaling GPU serving on your cloud or private VPC',
        'CI evaluation harness, latency tuning & observability',
        'Post-launch stabilization & engineer knowledge transfer',
      ],
      popular: true,
      ctaLabel: 'Start Deployment',
    },
    {
      id: 'ai-fde-enterprise',
      name: 'Forward Deployment & Enterprise AI',
      priceUSD: 8999,
      billingUnit: 'month',
      description: 'Embedded FDE + Enterprise Suite',
      features: [
        'Dedicated embedded Forward Deployment Engineer(s)',
        'End-to-end data pipelines, pre/post-training & fine-tuning',
        'Private VPC or air-gapped on-premise model deployment',
        'Custom ERP/CRM/internal tool agentic integrations',
        'Enterprise guardrails, audit logs & SOC2-ready controls',
        'Priority SLA, weekly roadmap sprints & continuous evals',
      ],
      popular: false,
      ctaLabel: 'Engage FDE Team',
    },
  ],
  development: [
    {
      id: 'dev-basic',
      name: 'Basic App Package',
      priceUSD: 499,
      billingUnit: 'project',
      description: 'Frontend Development',
      features: [
        'Mobile or web app for your users',
        'Converting your design into working app',
        'Connecting to external services & APIs',
        'Smooth animations and transitions',
        '10-30 Day Delivery',
        'Unlimited revisions during scope',
      ],
      popular: false,
      ctaLabel: 'Start Your Project',
    },
    {
      id: 'dev-starter',
      name: 'Complete Starter Package',
      priceUSD: 1999,
      billingUnit: 'project',
      description: 'MVP Development',
      features: [
        'Mobile/web app plus admin dashboard',
        'Custom design for your brand',
        'Full backend architecture & database setup',
        'Optional AI chatbot or RAG integration',
        '1-3 Month Delivery',
        'App Store & Play Store publishing',
      ],
      popular: true,
      ctaLabel: 'Start Your Project',
    },
    {
      id: 'dev-full',
      name: 'Everything You Need',
      priceUSD: 3499,
      billingUnit: 'project',
      description: 'Full-Cycle Development',
      features: [
        'User app, business app & admin dashboard',
        'Premium customized design system',
        'Complete scalable backend built for growth',
        '2-4 Month Delivery',
        'Thorough QA testing & production rollout',
        'Full ownership & source handoff',
      ],
      popular: false,
      ctaLabel: 'Start Your Project',
    },
  ],
  maintenance: [
    {
      id: 'maint-essential',
      name: 'Essential Care Plan',
      priceUSD: 99,
      billingUnit: 'month',
      description: 'Basic',
      features: [
        'Fix up to 5 bugs each week',
        'Add 1 small feature every 2 months',
        'Monthly speed & reliability improvements',
        'Email support (24-hour response)',
        'Monthly security checks & progress summaries',
      ],
      popular: false,
      ctaLabel: 'Get Started',
    },
    {
      id: 'maint-standard',
      name: 'Most Popular Plan',
      priceUSD: 299,
      billingUnit: 'month',
      description: 'Standard',
      features: [
        'Fix up to 10 bugs each week',
        'Add 2 new features each month',
        'Bi-weekly performance & prompt tuning',
        'Urgent help within 6 hours',
        'Monthly security check-ups & planning call',
      ],
      popular: true,
      ctaLabel: 'Get Started',
    },
    {
      id: 'maint-complete',
      name: 'Complete Care Package',
      priceUSD: 799,
      billingUnit: 'month',
      description: 'Premium',
      features: [
        'Unlimited bug fixes anytime',
        'Custom feature & AI roadmap for growth',
        'Weekly performance & security reviews',
        'Round-the-clock support (2-hour response)',
        'Dedicated technical manager',
      ],
      popular: false,
      ctaLabel: 'Get Started',
    },
  ],
};

export const WHY_US_STATS = [
  {
    number: '8+',
    label: 'Projects Delivered',
    icon: 'fas fa-check-circle',
    description: 'Full-stack web apps, PWAs, mobile apps, and AI deployments',
  },
  {
    number: '6+',
    label: 'Satisfied Clients',
    icon: 'fas fa-users',
    description: 'Delivered with high-reliability production handoffs',
  },
  {
    number: '100+',
    label: 'Community Members',
    icon: 'fas fa-heart',
    description: 'Growing network of AI engineers, builders, and businesses',
  },
  {
    number: '2+',
    label: 'Years Experience',
    icon: 'fas fa-calendar',
    description: 'Shipping software and AI solutions since 2022',
  },
] as const;
