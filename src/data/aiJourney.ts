import type { RAGEdge, RAGNode, TalentFitStage } from "@/types/portfolio";

export const TALENTFIT_WORKFLOW: TalentFitStage[] = [
  {
    id: "upload",
    step: 1,
    title: "Resume Upload",
    shortTitle: "Upload",
    summary:
      "Accepts single or multiple candidate resumes in PDF and plain text formats, extracting clean text streams ready for downstream analysis.",
    tech: ["Streamlit", "PDF processing", "TXT input"],
    illustrativePayload: `{
  "source": "candidate_resume.pdf",
  "format": "PDF / TXT",
  "pipeline_step": "text_extraction",
  "status": "ready_for_llm"
}`,
  },
  {
    id: "extraction",
    step: 2,
    title: "AI Extraction",
    shortTitle: "Extract",
    summary:
      "Sends extracted resume content and parsing instructions to Google Gemini so unstructured career histories become consistent fields.",
    tech: ["Python", "Google Gemini"],
    illustrativePayload: `{
  "model": "google-gemini",
  "task": "extract_candidate_attributes",
  "targets": ["skills", "experience", "education", "projects"]
}`,
  },
  {
    id: "profile",
    step: 3,
    title: "Structured Profile",
    shortTitle: "Structure",
    summary:
      "Validates model output into typed Pydantic schemas so downstream matching logic relies on predictable fields rather than raw prose.",
    tech: ["Pydantic", "Python"],
    illustrativePayload: `class CandidateProfile(BaseModel):
    name: str
    skills: list[str]
    experience_summary: str
    education: list[str]`,
  },
  {
    id: "matching",
    step: 4,
    title: "Skill Matching",
    shortTitle: "Match",
    summary:
      "Compares each structured candidate profile against the target job description to isolate matched competencies and missing requirements.",
    tech: ["Google Gemini", "Pydantic"],
    illustrativePayload: `{
  "job_requirements": ["TypeScript", "React", "REST APIs"],
  "matched_skills": ["TypeScript", "React"],
  "missing_skills": ["...flagged for review"]
}`,
  },
  {
    id: "score",
    step: 5,
    title: "Match Score",
    shortTitle: "Score",
    summary:
      "Produces a structured matching score alongside qualitative skill alignment notes so reviewers can compare candidates against the same role criteria.",
    tech: ["Python", "Pydantic"],
    illustrativePayload: `{
  "match_score": "<computed_from_jd>",
  "matched_vs_missing": "structured breakdown",
  "note": "Illustrative schema only — no sample scores"
}`,
  },
  {
    id: "ranking",
    step: 6,
    title: "Candidate Ranking",
    shortTitle: "Rank & Export",
    summary:
      "Orders evaluated candidates by alignment score in Streamlit and offers one-click CSV export for downstream recruiter review.",
    tech: ["Streamlit", "CSV Export"],
    illustrativePayload: `columns = [
  "Candidate",
  "Match Score",
  "Matched Skills",
  "Missing Skills"
]
export_format = "candidates_ranked.csv"`,
  },
];

export const RAG_NODES: RAGNode[] = [
  {
    id: "query",
    label: "User Query",
    group: "input",
    description:
      "Incoming natural-language request entering the application layer through a typed FastAPI endpoint.",
    details: [
      "Validated request schemas with Pydantic before any retrieval or model call.",
      "Separated from UI logic to support benchmarking and repeatable tests.",
    ],
    stack: ["FastAPI", "Pydantic"],
    x: 10,
    y: 50,
  },
  {
    id: "guardrails",
    label: "Guardrails & Cache",
    group: "safety",
    description:
      "Pre-flight checks and response caching reduce redundant token spend and screen unsafe or off-topic inputs.",
    details: [
      "Input and output guardrails keep responses constrained to supported scope.",
      "Response caching short-circuits repeated queries and supports cost analysis.",
    ],
    stack: ["Guardrails", "Response Caching", "Cost Analysis"],
    x: 30,
    y: 50,
  },
  {
    id: "bm25",
    label: "BM25 Lexical Search",
    group: "retrieval",
    description:
      "Keyword-based sparse retrieval capturing exact terminology, identifiers, acronyms, and domain terms.",
    details: [
      "Complements dense embeddings where exact wording matters.",
      "Runs alongside semantic retrieval as one half of hybrid search.",
    ],
    stack: ["BM25", "Hybrid Retrieval"],
    x: 50,
    y: 22,
  },
  {
    id: "vector",
    label: "Vector Embeddings",
    group: "retrieval",
    description:
      "Dense semantic search over embedded document chunks stored in a vector database like ChromaDB.",
    details: [
      "Finds conceptually related passages even when phrasing differs.",
      "Paired with BM25 to avoid missing exact keyword hits.",
    ],
    stack: ["Embeddings", "ChromaDB", "Vector Databases"],
    x: 50,
    y: 78,
  },
  {
    id: "rrf",
    label: "Reciprocal Rank Fusion",
    group: "fusion",
    description:
      "Merges ranked lists from BM25 and dense vector search into a single unified ranking without brittle score scaling.",
    details: [
      "Rewards chunks surfaced consistently by both lexical and semantic retrievers.",
      "Supplies stronger, cleaner context to the generation step.",
    ],
    stack: ["RRF", "Hybrid Retrieval"],
    x: 69,
    y: 50,
  },
  {
    id: "synthesis",
    label: "LLM Synthesis",
    group: "synthesis",
    description:
      "Generates grounded answers or validated structured JSON outputs using Google Gemini and Pydantic schemas.",
    details: [
      "Context assembled from fused retrieval passages.",
      "Outputs constrained with Pydantic structured extraction where deterministic fields matter.",
    ],
    stack: ["LLM Applications", "Google Gemini", "Pydantic"],
    x: 87,
    y: 28,
  },
  {
    id: "eval",
    label: "RAGAS & Tracing",
    group: "evaluation",
    description:
      "Offline and runtime visibility combining RAGAS evaluation metrics, LangSmith traces, and token cost tracking.",
    details: [
      "Tracks retrieval and answer quality systematically across prompt or chunking changes.",
      "Inspects latency, token volume, and per-run cost through LangSmith tracing.",
    ],
    stack: ["RAGAS", "LangSmith", "Cost Analysis"],
    x: 87,
    y: 74,
  },
];

export const RAG_EDGES: RAGEdge[] = [
  { from: "query", to: "guardrails" },
  { from: "guardrails", to: "bm25", label: "Lexical" },
  { from: "guardrails", to: "vector", label: "Semantic" },
  { from: "bm25", to: "rrf" },
  { from: "vector", to: "rrf" },
  { from: "rrf", to: "synthesis" },
  { from: "synthesis", to: "eval", label: "Trace & Score" },
];
