// ═══════════════════════════════════════════════════════════════
//  SIYADA x Al Nafidha — Category & Technology Landscape Data
// ═══════════════════════════════════════════════════════════════

export const CATEGORIES = [
  { id: "rag", name: "RAG-Based Solutions", icon: "\u{1F9E0}", color: "#a855f7", description: "Retrieval-Augmented Generation connecting LLMs to private data" },
  { id: "chatbots", name: "Chatbots & Conversational AI", icon: "\u{1F4AC}", color: "#3b82f6", description: "24/7 intelligent conversational interfaces" },
  { id: "agents", name: "Multi-Agent Systems", icon: "\u26A1", color: "#f59e0b", description: "Teams of collaborating AI agents" },
  { id: "docintel", name: "Document Intelligence", icon: "\u{1F4C4}", color: "#6366f1", description: "Extract and understand data from any document" },
  { id: "automation", name: "Workflow Automation", icon: "\u2699\uFE0F", color: "#10b981", description: "AI-powered business process automation" },
  { id: "analytics", name: "Data Analytics & BI", icon: "\u{1F4CA}", color: "#0891b2", description: "AI-enhanced analytics and business intelligence" },
  { id: "content", name: "Content Generation", icon: "\u270D\uFE0F", color: "#ec4899", description: "AI-powered content creation at scale" },
  { id: "voice", name: "Voice & Speech AI", icon: "\u{1F399}\uFE0F", color: "#84cc16", description: "Speech recognition, synthesis, and voice agents" },
  { id: "vision", name: "Computer Vision", icon: "\u{1F441}\uFE0F", color: "#ef4444", description: "Visual intelligence from cameras and images" },
  { id: "industry", name: "Industry-Specific Solutions", icon: "\u{1F3ED}", color: "#f97316", description: "Vertical AI solutions for specific sectors" },
  { id: "cyber", name: "AI for Cybersecurity", icon: "\u{1F6E1}\uFE0F", color: "#dc2626", description: "AI-powered security operations and threat detection" },
  { id: "twins", name: "Digital Twins & Physical Ops", icon: "\u{1F3D7}\uFE0F", color: "#8b5cf6", description: "Virtual replicas of physical systems" },
  { id: "hr", name: "AI for HR & Talent", icon: "\u{1F465}", color: "#14b8a6", description: "AI-enhanced human resources management" },
  { id: "apa", name: "Agentic Process Automation", icon: "\u{1F916}", color: "#d946ef", description: "End-to-end autonomous business processes" },
  { id: "blockchain", name: "Blockchain & Trust", icon: "\u26D3\uFE0F", color: "#0ea5e9", description: "Blockchain-based trust and verification layer" },
  { id: "cloud", name: "Cloud Optimization", icon: "\u2601\uFE0F", color: "#22d3ee", description: "Azure cost intelligence and cloud optimization" }
];

export const TECH_LANDSCAPE = [
  {
    id: "frameworks",
    title: "Multi-Agent Frameworks",
    icon: "\u26A1",
    color: "#f59e0b",
    description: "The industry is moving from single-model AI to collaborative systems of specialized agents.",
    items: [
      { name: "CrewAI", developer: "CrewAI Inc.", repo: "github.com/crewAIInc/crewAI", keyStrength: "Role-based agent orchestration with a simple, Pythonic API. Enterprise layer (AMP) for deployment. 500K+ agents spun up.", bestFor: "Business process automation, research crews, content pipelines." },
      { name: "AutoGen", developer: "Microsoft", repo: "github.com/microsoft/autogen", keyStrength: "Enterprise-grade multi-agent conversations with cross-language support and deep Azure integration.", bestFor: "Complex enterprise workflows, meeting facilitators, code generation." },
      { name: "LangGraph", developer: "LangChain", repo: "github.com/langchain-ai/langgraph", keyStrength: "Graph-based, stateful agent orchestration. Best for complex, cyclical workflows with human-in-the-loop.", bestFor: "Stateful applications, complex decision trees, agentic RAG." },
      { name: "OpenAI Swarm", developer: "OpenAI", repo: "github.com/openai/swarm", keyStrength: "Lightweight, experimental framework focused on agent handoffs and routines.", bestFor: "Prototyping, simple multi-agent demos, educational purposes." },
      { name: "Semantic Kernel", developer: "Microsoft", repo: "github.com/microsoft/semantic-kernel", keyStrength: "SDK for integrating LLMs into conventional apps (C#, Python, Java). Deep Microsoft ecosystem integration.", bestFor: "Enterprise apps needing LLM capabilities within existing .NET/Java stacks." }
    ]
  },
  {
    id: "protocols",
    title: "Agent Communication Protocols",
    icon: "\u{1F517}",
    color: "#3b82f6",
    description: "For agents to work across systems and vendors, they need standard protocols.",
    items: [
      { name: "MCP (Model Context Protocol)", developer: "Anthropic", repo: "", keyStrength: "Standardizes how an AI agent connects to external tools and data sources (databases, APIs, file systems). Think of it as a universal USB-C port for AI context.", bestFor: "Provides the 'hands and eyes' for an agent." },
      { name: "A2A (Agent-to-Agent)", developer: "Google", repo: "", keyStrength: "An open protocol for agents to communicate with each other, regardless of their underlying framework. Enables cross-platform agent collaboration.", bestFor: "Provides the 'voice' for agents to talk to each other." }
    ]
  },
  {
    id: "rag-tools",
    title: "Open-Source RAG & Knowledge Tools",
    icon: "\u{1F9E0}",
    color: "#a855f7",
    description: "Battle-tested open-source tools for building RAG-based knowledge solutions.",
    items: [
      { name: "LlamaIndex", developer: "LlamaIndex", repo: "github.com/run-llama/llama_index", keyStrength: "The most comprehensive data framework for LLM applications. Best for complex data ingestion and indexing.", bestFor: "40k+ stars" },
      { name: "LangChain", developer: "LangChain", repo: "github.com/langchain-ai/langchain", keyStrength: "The most popular framework for building LLM-powered applications. Massive ecosystem of integrations.", bestFor: "100k+ stars" },
      { name: "RAGFlow", developer: "InfiniFlow", repo: "github.com/infiniflow/ragflow", keyStrength: "Deep document understanding with visual chunking. Excellent for complex PDFs with tables and charts.", bestFor: "30k+ stars" },
      { name: "Danswer (Onyx)", developer: "Danswer AI", repo: "github.com/danswer-ai/danswer", keyStrength: "Open-source enterprise search and Q&A. Connects to Slack, Google Drive, Confluence, etc. out of the box.", bestFor: "15k+ stars" },
      { name: "AnythingLLM", developer: "Mintplex Labs", repo: "github.com/Mintplex-Labs/anything-llm", keyStrength: "Full-stack, all-in-one RAG application. Simple to deploy with a desktop app. Great for quick demos.", bestFor: "30k+ stars" },
      { name: "PrivateGPT", developer: "Zylon AI", repo: "github.com/zylon-ai/private-gpt", keyStrength: "Fully private, offline RAG. Designed for air-gapped environments where data cannot leave the premises.", bestFor: "55k+ stars" },
      { name: "Quivr", developer: "Quivr", repo: "github.com/QuivrHQ/quivr", keyStrength: "Second brain for teams. Good UI for uploading and chatting with documents.", bestFor: "37k+ stars" },
      { name: "Kotaemon", developer: "Cinnamon", repo: "github.com/Cinnamon/kotaemon", keyStrength: "Clean, customizable RAG UI with citation support. Easy to white-label.", bestFor: "20k+ stars" },
      { name: "Haystack", developer: "deepset", repo: "github.com/deepset-ai/haystack", keyStrength: "Modular NLP framework by deepset. Strong focus on production-grade pipelines.", bestFor: "18k+ stars" },
      { name: "Verba", developer: "Weaviate", repo: "github.com/weaviate/Verba", keyStrength: "RAG chatbot powered by Weaviate vector database. Great for Weaviate-centric deployments.", bestFor: "6k+ stars" }
    ]
  },
  {
    id: "llms",
    title: "Open-Source LLMs & Deployment",
    icon: "\u{1F916}",
    color: "#10b981",
    description: "Deploy powerful LLMs on-premises for clients with strict data sovereignty requirements.",
    items: [
      { name: "Llama 3.1 / 3.2", developer: "Meta", repo: "", keyStrength: "Best open-weight general-purpose model family. Available in 8B, 70B, 405B sizes.", bestFor: "LLM" },
      { name: "Mistral / Mixtral", developer: "Mistral AI", repo: "", keyStrength: "Strong European model with excellent multilingual capabilities. Mixture-of-experts architecture.", bestFor: "LLM" },
      { name: "Qwen 2.5", developer: "Alibaba", repo: "", keyStrength: "Excellent multilingual performance, particularly strong in Arabic and Asian languages.", bestFor: "LLM" },
      { name: "DeepSeek V3 / R1", developer: "DeepSeek", repo: "", keyStrength: "State-of-the-art reasoning capabilities. Strong competitor to proprietary models.", bestFor: "LLM" },
      { name: "Allam", developer: "SDAIA (Saudi)", repo: "", keyStrength: "The Saudi national LLM. Critical for government projects requiring a locally-developed model.", bestFor: "LLM" },
      { name: "Phi-4", developer: "Microsoft", repo: "", keyStrength: "Small but powerful model (14B). Excellent for on-device and edge deployments.", bestFor: "LLM" },
      { name: "Gemma 2", developer: "Google", repo: "", keyStrength: "Open model family. Good for fine-tuning on specific tasks.", bestFor: "LLM" },
      { name: "Ollama", developer: "Ollama", repo: "github.com/ollama/ollama", keyStrength: "Easiest way to run LLMs locally. One-command setup.", bestFor: "Deployment" },
      { name: "vLLM", developer: "vLLM Project", repo: "github.com/vllm-project/vllm", keyStrength: "High-throughput, production-grade LLM serving engine. The standard for enterprise deployment.", bestFor: "Deployment" },
      { name: "LocalAI", developer: "LocalAI", repo: "github.com/mudler/LocalAI", keyStrength: "OpenAI API-compatible local inference server. Drop-in replacement for OpenAI.", bestFor: "Deployment" },
      { name: "Hugging Face TGI", developer: "Hugging Face", repo: "github.com/huggingface/text-generation-inference", keyStrength: "Production-ready inference server from Hugging Face.", bestFor: "Deployment" },
      { name: "Unsloth", developer: "Unsloth AI", repo: "github.com/unslothai/unsloth", keyStrength: "2-5x faster LLM fine-tuning with 80% less memory. Essential for custom model training.", bestFor: "Fine-tuning" },
      { name: "Axolotl", developer: "OpenAccess AI", repo: "github.com/OpenAccess-AI-Collective/axolotl", keyStrength: "Streamlined fine-tuning tool supporting multiple methods (LoRA, QLoRA, full fine-tune).", bestFor: "Fine-tuning" }
    ]
  },
  {
    id: "automation",
    title: "Workflow Automation & Low-Code",
    icon: "\u2699\uFE0F",
    color: "#ec4899",
    description: "Low-code platforms for building AI-powered workflows and applications.",
    items: [
      { name: "n8n", developer: "n8n GmbH", repo: "github.com/n8n-io/n8n", keyStrength: "The most powerful open-source workflow automation tool. Native AI agent nodes. Self-hostable.", bestFor: "Workflow Automation" },
      { name: "Dify", developer: "LangGenius", repo: "github.com/langgenius/dify", keyStrength: "Open-source LLMOps platform. Visual builder for RAG apps, agents, and workflows.", bestFor: "LLMOps" },
      { name: "Langflow", developer: "Langflow AI", repo: "github.com/langflow-ai/langflow", keyStrength: "Visual IDE for building multi-agent and RAG applications. Drag-and-drop LangChain.", bestFor: "Visual Builder" },
      { name: "Flowise", developer: "Flowise AI", repo: "github.com/FlowiseAI/Flowise", keyStrength: "Low-code builder for LLM apps. Simpler than Langflow, great for quick prototyping.", bestFor: "Prototyping" },
      { name: "Activepieces", developer: "Activepieces", repo: "github.com/activepieces/activepieces", keyStrength: "Open-source Zapier alternative with growing AI capabilities.", bestFor: "Automation" }
    ]
  },
  {
    id: "cv-doc",
    title: "Computer Vision & Document AI",
    icon: "\u{1F441}\uFE0F",
    color: "#ef4444",
    description: "Tools for visual intelligence, OCR, and document understanding.",
    items: [
      { name: "Ultralytics (YOLOv8/v9/v10)", developer: "Ultralytics", repo: "github.com/ultralytics/ultralytics", keyStrength: "State-of-the-art real-time object detection, segmentation, and classification.", bestFor: "Object Detection" },
      { name: "Roboflow", developer: "Roboflow", repo: "roboflow.com", keyStrength: "End-to-end platform for building, training, and deploying CV models. Dataset management.", bestFor: "CV Platform" },
      { name: "PaddleOCR", developer: "PaddlePaddle", repo: "github.com/PaddlePaddle/PaddleOCR", keyStrength: "Multilingual OCR toolkit with excellent Arabic support.", bestFor: "OCR" },
      { name: "Surya OCR", developer: "Vik Paruchuri", repo: "github.com/VikParuchuri/surya", keyStrength: "Multilingual OCR with line-level detection. 90+ languages.", bestFor: "OCR" },
      { name: "Marker", developer: "Vik Paruchuri", repo: "github.com/VikParuchuri/marker", keyStrength: "Converts PDF to clean Markdown. Essential for RAG data preparation.", bestFor: "PDF Processing" },
      { name: "Docling", developer: "IBM", repo: "github.com/DS4SD/docling", keyStrength: "IBM's document parsing library. Handles complex layouts, tables, and figures.", bestFor: "Document Parsing" },
      { name: "Unstructured.io", developer: "Unstructured", repo: "github.com/Unstructured-IO/unstructured", keyStrength: "ETL for unstructured data. Ingests PDFs, images, HTML into clean, chunked text.", bestFor: "Data ETL" }
    ]
  },
  {
    id: "voice",
    title: "Voice & Speech AI",
    icon: "\u{1F399}\uFE0F",
    color: "#84cc16",
    description: "Tools for speech recognition, synthesis, and voice AI agents.",
    items: [
      { name: "OpenAI Whisper", developer: "OpenAI", repo: "github.com/openai/whisper", keyStrength: "The gold standard for speech-to-text. Excellent multilingual and Arabic support.", bestFor: "STT" },
      { name: "Faster-Whisper", developer: "SYSTRAN", repo: "github.com/SYSTRAN/faster-whisper", keyStrength: "CTranslate2-based Whisper. 4x faster inference with same accuracy.", bestFor: "Fast STT" },
      { name: "WhisperX", developer: "Max Bain", repo: "github.com/m-bain/whisperX", keyStrength: "Whisper with word-level timestamps and speaker diarization.", bestFor: "STT + Diarization" },
      { name: "Piper TTS", developer: "Rhasspy", repo: "github.com/rhasspy/piper", keyStrength: "Fast, local text-to-speech. Supports Arabic voices.", bestFor: "TTS" },
      { name: "Bark", developer: "Suno AI", repo: "github.com/suno-ai/bark", keyStrength: "Generative audio model. Can produce speech, music, and sound effects.", bestFor: "Audio Generation" },
      { name: "Vapi.ai", developer: "Vapi", repo: "vapi.ai", keyStrength: "Platform for building, testing, and deploying voice AI agents over phone.", bestFor: "Voice Agents" },
      { name: "Retell AI", developer: "Retell", repo: "retellai.com", keyStrength: "Build human-like conversational voice agents. Low-latency.", bestFor: "Voice Agents" },
      { name: "LiveKit", developer: "LiveKit", repo: "github.com/livekit/livekit", keyStrength: "Open-source real-time communication platform. Foundation for voice/video AI agents.", bestFor: "Real-time Comms" }
    ]
  }
];
