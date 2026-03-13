import { useState } from "react";

const phases = [
  {
    id: 1,
    label: "Phase 1",
    period: "Year 2 · Semester 1",
    theme: "Build the Floor",
    color: "#4ADE80",
    accent: "#166534",
    description: "Don't touch LLM APIs yet. Go deep on foundations that will make everything else make sense.",
    weeks: "~16 weeks",
    sections: [
      {
        title: "📐 Math Foundations",
        priority: "CRITICAL",
        items: [
          {
            name: "Linear Algebra",
            type: "course",
            resource: "3Blue1Brown — Essence of Linear Algebra",
            url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
            note: "Watch every video. Pause. Redo the visualizations mentally. This changes how you see ML."
          },
          {
            name: "Calculus & Backprop",
            type: "course",
            resource: "3Blue1Brown — Essence of Calculus + Neural Networks series",
            url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr",
            note: "The neural network playlist (4 videos) is the best explanation of backprop ever made."
          },
          {
            name: "Probability & Statistics",
            type: "book",
            resource: "Probability for Machine Learning — Jason Brownlee (free PDF)",
            url: "https://machinelearningmastery.com/probability-for-machine-learning/",
            note: "Focus on: Bayes theorem, distributions, MLE, expectation. Skip advanced stats for now."
          },
        ]
      },
      {
        title: "💻 CS Fundamentals",
        priority: "CRITICAL",
        items: [
          {
            name: "Algorithms & Data Structures",
            type: "course",
            resource: "NeetCode 150 (LeetCode structured path)",
            url: "https://neetcode.io/roadmap",
            note: "Solve 3–4 problems/week. Focus on understanding patterns, not memorizing solutions."
          },
          {
            name: "Systems Thinking",
            type: "book",
            resource: "Computer Systems: A Programmer's Perspective (CS:APP) — Chapters 1, 5, 6",
            url: "https://csapp.cs.cmu.edu/",
            note: "Just those 3 chapters. Understand memory hierarchy, caching, and why GPU memory matters."
          },
          {
            name: "Python Fluency",
            type: "project",
            resource: "Implement a neural network from scratch in pure NumPy",
            url: "https://github.com/SkalskiP/make-sense",
            note: "No PyTorch. Just NumPy. Forward pass, backprop, gradient descent. This alone puts you ahead."
          },
        ]
      },
      {
        title: "🤖 Core ML Theory",
        priority: "HIGH",
        items: [
          {
            name: "ML Fundamentals",
            type: "course",
            resource: "fast.ai Practical Deep Learning for Coders (Part 1)",
            url: "https://course.fast.ai/",
            note: "Top-down approach — build first, understand second. Surprisingly deep despite the name."
          },
          {
            name: "The ML Bible",
            type: "book",
            resource: "Hands-On Machine Learning — Aurélien Géron (O'Reilly)",
            url: "https://github.com/ageron/handson-ml3",
            note: "Read chapters 1–4 and 10–12 deeply. The GitHub repo has all notebooks."
          },
        ]
      },
    ]
  },
  {
    id: 2,
    label: "Phase 2",
    period: "Year 2 · Semester 2",
    theme: "Go Deep on Deep Learning",
    color: "#60A5FA",
    accent: "#1e3a5f",
    description: "Now you're ready. Go from 'using neural nets' to 'understanding neural nets' at the architecture level.",
    weeks: "~16 weeks",
    sections: [
      {
        title: "🏗️ Deep Learning Architecture",
        priority: "CRITICAL",
        items: [
          {
            name: "The Deep Learning Textbook",
            type: "book",
            resource: "Dive into Deep Learning (d2l.ai) — free, interactive",
            url: "https://d2l.ai/",
            note: "The gold standard. Do the code exercises. Cover CNNs, RNNs, Attention, Transformers."
          },
          {
            name: "Build a Transformer from Scratch",
            type: "project",
            resource: "Andrej Karpathy — nanoGPT",
            url: "https://github.com/karpathy/nanoGPT",
            note: "Follow his YouTube video 'Let's build GPT from scratch'. Then read every line of nanoGPT."
          },
          {
            name: "Karpathy's Full Video Series",
            type: "course",
            resource: "Andrej Karpathy — Neural Networks: Zero to Hero",
            url: "https://karpathy.ai/zero-to-hero.html",
            note: "6 videos, ~10 hrs total. Best modern deep learning course that exists. Period."
          },
        ]
      },
      {
        title: "📊 Experiment Discipline",
        priority: "HIGH",
        items: [
          {
            name: "Experiment Tracking",
            type: "tool",
            resource: "Weights & Biases (wandb) — official tutorials",
            url: "https://docs.wandb.ai/tutorials",
            note: "Learn to track every run. MLOps hygiene matters and very few undergrads know it."
          },
          {
            name: "Read 1 Paper/Week",
            type: "habit",
            resource: "Papers With Code — trending section",
            url: "https://paperswithcode.com/",
            note: "Start with: Attention Is All You Need, ResNet, GPT-2 paper. Use connected code repos."
          },
        ]
      },
      {
        title: "🧑‍💻 First Real Project",
        priority: "HIGH",
        items: [
          {
            name: "End-to-End ML Project",
            type: "project",
            resource: "Kaggle competitions (start with Titanic → House Prices → NLP tasks)",
            url: "https://www.kaggle.com/competitions",
            note: "The goal isn't to win. It's to go: raw data → EDA → model → eval → iterate. Do this once fully."
          },
          {
            name: "Deploy Something",
            type: "project",
            resource: "Hugging Face Spaces — deploy a model demo",
            url: "https://huggingface.co/spaces",
            note: "Even a tiny demo you can share changes how you think about ML. Forces you to handle edge cases."
          },
        ]
      },
    ]
  },
  {
    id: 3,
    label: "Phase 3",
    period: "Year 3 · Semester 1",
    theme: "Specialize & Go Deep",
    color: "#F472B6",
    accent: "#5b1a3a",
    description: "Pick one area to go expert-level. Breadth is for beginners; depth is what gets you hired and respected.",
    weeks: "~16 weeks",
    sections: [
      {
        title: "🎯 Choose Your Specialization",
        priority: "CRITICAL",
        items: [
          {
            name: "Track A: LLMs & Reasoning",
            type: "course",
            resource: "Stanford CS224N — NLP with Deep Learning (free lectures on YouTube)",
            url: "https://web.stanford.edu/class/cs224n/",
            note: "Best NLP course. Go through all lecture slides + assignments. Very rigorous."
          },
          {
            name: "Track B: ML Systems & Infra",
            type: "course",
            resource: "Full Stack Deep Learning (FSDL) — free course",
            url: "https://fullstackdeeplearning.com/course/2022/",
            note: "Covers the entire production ML stack. Rare and valuable knowledge for undergrads."
          },
          {
            name: "Track C: Agents & RL",
            type: "course",
            resource: "Hugging Face Deep RL Course — free",
            url: "https://huggingface.co/learn/deep-rl-course/unit0/introduction",
            note: "Hands-on, structured, free. Goes from policy gradients to PPO to multi-agent."
          },
        ]
      },
      {
        title: "📄 Paper Reading Depth",
        priority: "HIGH",
        items: [
          {
            name: "Learn to Annotate Papers",
            type: "tool",
            resource: "Connected Papers + Semantic Scholar",
            url: "https://www.connectedpapers.com/",
            note: "Use these to map a research area. Pick 1 topic, find the 10 most influential papers, read them all."
          },
          {
            name: "ML Paper Reading Guide",
            type: "guide",
            resource: "How to read a CS research paper — Michael Mitzenmacher",
            url: "https://www.cs.princeton.edu/courses/archive/fall13/cos597E/papers/howtoread.pdf",
            note: "Short (2 pages). Read it. Then apply the 3-pass method to every paper from now on."
          },
        ]
      },
      {
        title: "🌍 Community & Network",
        priority: "MEDIUM",
        items: [
          {
            name: "Twitter/X ML Community",
            type: "community",
            resource: "Follow: @karpathy, @ylecun, @goodfellow_ian, @hardmaru, @cwolferesearch",
            url: "https://twitter.com",
            note: "Read their threads, not just their posts. This is where practitioners discuss ideas informally."
          },
          {
            name: "Discord: EleutherAI",
            type: "community",
            resource: "EleutherAI Discord — open-source LLM research community",
            url: "https://discord.gg/zBGx3azzUn",
            note: "Active researchers discussing real problems. Lurk first, then contribute when you have something."
          },
          {
            name: "Hugging Face Forums",
            type: "community",
            resource: "Hugging Face Community — forums and Discord",
            url: "https://discuss.huggingface.co/",
            note: "Great for practical implementation questions. Also look at model card discussions."
          },
        ]
      },
    ]
  },
  {
    id: 4,
    label: "Phase 4",
    period: "Year 3 · Semester 2 → Year 4",
    theme: "Build, Publish, Contribute",
    color: "#FBBF24",
    accent: "#5c3d00",
    description: "This is where good students become exceptional ones. Stop consuming. Start creating.",
    weeks: "~1 year",
    sections: [
      {
        title: "🔬 Research or Industry Project",
        priority: "CRITICAL",
        items: [
          {
            name: "Join a Research Lab",
            type: "action",
            resource: "Email professors with a specific proposal based on their latest paper",
            url: "https://arxiv.org/",
            note: "Don't say 'I want to learn ML'. Say: 'I read your paper X and I think extending it with Y is interesting. Can I work on this?'"
          },
          {
            name: "Contribute to Open Source",
            type: "project",
            resource: "Hugging Face Transformers library — good first issues",
            url: "https://github.com/huggingface/transformers/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22",
            note: "Even fixing docs or adding a model card counts. The PR history is your public portfolio."
          },
          {
            name: "LLM Evaluation Frameworks",
            type: "project",
            resource: "EleutherAI lm-evaluation-harness",
            url: "https://github.com/EleutherAI/lm-evaluation-harness",
            note: "Understanding eval is underrated. Run this on a small model, understand what the benchmarks actually measure."
          },
        ]
      },
      {
        title: "✍️ Write Publicly",
        priority: "HIGH",
        items: [
          {
            name: "Start a Technical Blog",
            type: "tool",
            resource: "Substack or GitHub Pages (Jekyll/Hugo) — both free",
            url: "https://substack.com",
            note: "Write 1 post/month. Explain a paper you read, a bug you fixed, an experiment you ran. Quality > quantity."
          },
          {
            name: "Inspiration: What Good Posts Look Like",
            type: "resource",
            resource: "Lilian Weng's Blog (lilianweng.github.io) — the gold standard",
            url: "https://lilianweng.github.io/",
            note: "Deep dives, clear diagrams, rigorous but readable. Study her writing style."
          },
        ]
      },
      {
        title: "🚀 Advanced Technical Skills",
        priority: "HIGH",
        items: [
          {
            name: "GPU Programming Basics",
            type: "course",
            resource: "NVIDIA CUDA Programming Guide + Jeremy Howard's GPU course",
            url: "https://github.com/fastai/course-gpu",
            note: "You don't need to be a CUDA expert, but knowing why memory bandwidth matters is critical."
          },
          {
            name: "LLM Fine-tuning & RLHF",
            type: "project",
            resource: "trl library by Hugging Face — examples for SFT, RLHF, DPO",
            url: "https://github.com/huggingface/trl",
            note: "Fine-tune a small model (7B) on a custom task. Understand LoRA, QLoRA, what alignment actually means."
          },
          {
            name: "AI Agents",
            type: "project",
            resource: "LangGraph — build multi-step agents with state",
            url: "https://github.com/langchain-ai/langgraph",
            note: "Build a real agent that does something useful. Agentic evals are a hot research area right now."
          },
        ]
      },
    ]
  },
];

const typeColors = {
  course: { bg: "#dbeafe", text: "#1e40af", label: "COURSE" },
  book: { bg: "#fce7f3", text: "#9d174d", label: "BOOK" },
  project: { bg: "#dcfce7", text: "#166534", label: "PROJECT" },
  tool: { bg: "#fef3c7", text: "#92400e", label: "TOOL" },
  community: { bg: "#ede9fe", text: "#5b21b6", label: "COMMUNITY" },
  habit: { bg: "#ffedd5", text: "#9a3412", label: "HABIT" },
  guide: { bg: "#f0fdf4", text: "#14532d", label: "GUIDE" },
  action: { bg: "#fef9c3", text: "#713f12", label: "ACTION" },
  resource: { bg: "#f1f5f9", text: "#334155", label: "RESOURCE" },
};

const priorityStyles = {
  CRITICAL: { bg: "#fee2e2", text: "#991b1b", dot: "#ef4444" },
  HIGH: { bg: "#fef3c7", text: "#92400e", dot: "#f59e0b" },
  MEDIUM: { bg: "#f0fdf4", text: "#166534", dot: "#22c55e" },
};

export default function Roadmap() {
  const [activePhase, setActivePhase] = useState(0);
  const [expandedItems, setExpandedItems] = useState({});

  const phase = phases[activePhase];

  const toggleItem = (key) => {
    setExpandedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#0a0a0f",
      minHeight: "100vh",
      color: "#e2e8f0",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #0f0f1a 100%)",
        borderBottom: "1px solid #1e293b",
        padding: "48px 48px 32px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#64748b", marginBottom: "12px", fontFamily: "monospace" }}>
          CS + AI UNDERGRADUATE · LEARNING ROADMAP
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: "700",
          color: "#f8fafc",
          margin: "0 0 12px",
          letterSpacing: "-1px",
          lineHeight: 1.1,
        }}>
          From Student to Top Practitioner
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "16px", maxWidth: "560px", margin: "0 auto", lineHeight: 1.6, fontFamily: "sans-serif" }}>
          A structured 2-year path focused on what doesn't go out of date — with specific resources for every step.
        </p>

        {/* Phase selector */}
        <div style={{
          display: "flex",
          gap: "8px",
          justifyContent: "center",
          marginTop: "36px",
          flexWrap: "wrap",
        }}>
          {phases.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActivePhase(i)}
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: activePhase === i ? `2px solid ${p.color}` : "2px solid #1e293b",
                background: activePhase === i ? `${p.color}18` : "transparent",
                color: activePhase === i ? p.color : "#64748b",
                fontSize: "13px",
                fontFamily: "monospace",
                cursor: "pointer",
                transition: "all 0.2s",
                letterSpacing: "0.5px",
              }}
            >
              {p.label}
              <div style={{ fontSize: "10px", marginTop: "2px", opacity: 0.7 }}>{p.period}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Phase Content */}
      <div style={{ maxWidth: "100%", margin: "0 auto", padding: "40px 48px" }}>

        {/* Phase Header */}
        <div style={{
          background: `linear-gradient(135deg, ${phase.color}12, ${phase.color}06)`,
          border: `1px solid ${phase.color}30`,
          borderRadius: "16px",
          padding: "28px 32px",
          marginBottom: "32px",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: "-20px", right: "-20px",
            width: "120px", height: "120px",
            background: `${phase.color}08`,
            borderRadius: "50%",
          }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: phase.color, letterSpacing: "3px", marginBottom: "8px" }}>
                {phase.label.toUpperCase()} · {phase.period}
              </div>
              <h2 style={{ fontSize: "26px", fontWeight: "700", color: "#f8fafc", margin: "0 0 12px", letterSpacing: "-0.5px" }}>
                {phase.theme}
              </h2>
              <p style={{ color: "#94a3b8", margin: 0, lineHeight: 1.6, fontFamily: "sans-serif", fontSize: "15px", maxWidth: "560px" }}>
                {phase.description}
              </p>
            </div>
            <div style={{
              background: `${phase.color}15`,
              border: `1px solid ${phase.color}40`,
              borderRadius: "8px",
              padding: "10px 16px",
              textAlign: "center",
              minWidth: "80px",
            }}>
              <div style={{ fontSize: "20px", fontWeight: "700", color: phase.color }}>{phase.weeks.split(" ")[0]}</div>
              <div style={{ fontSize: "10px", color: "#64748b", fontFamily: "monospace", letterSpacing: "1px" }}>WEEKS</div>
            </div>
          </div>
        </div>

        {/* Sections */}
        {phase.sections.map((section, si) => {
          const pStyle = priorityStyles[section.priority];
          return (
            <div key={si} style={{ marginBottom: "28px" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "14px",
              }}>
                <h3 style={{ fontSize: "17px", fontWeight: "600", color: "#e2e8f0", margin: 0 }}>
                  {section.title}
                </h3>
                <span style={{
                  background: pStyle.bg,
                  color: pStyle.text,
                  fontSize: "10px",
                  fontFamily: "monospace",
                  letterSpacing: "1.5px",
                  padding: "3px 8px",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}>
                  <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: pStyle.dot, display: "inline-block" }} />
                  {section.priority}
                </span>
              </div>

              {section.items.map((item, ii) => {
                const key = `${si}-${ii}`;
                const expanded = expandedItems[key];
                const tStyle = typeColors[item.type] || typeColors.resource;

                return (
                  <div key={ii} style={{
                    background: "#111827",
                    border: "1px solid #1e293b",
                    borderRadius: "12px",
                    marginBottom: "10px",
                    overflow: "hidden",
                    transition: "border-color 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "#334155"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "#1e293b"}
                  >
                    <div
                      onClick={() => toggleItem(key)}
                      style={{
                        padding: "16px 20px",
                        cursor: "pointer",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1, minWidth: 0 }}>
                        <span style={{
                          background: tStyle.bg,
                          color: tStyle.text,
                          fontSize: "9px",
                          fontFamily: "monospace",
                          letterSpacing: "1px",
                          padding: "3px 7px",
                          borderRadius: "4px",
                          whiteSpace: "nowrap",
                        }}>
                          {tStyle.label}
                        </span>
                        <span style={{ fontWeight: "600", color: "#f1f5f9", fontSize: "15px" }}>{item.name}</span>
                      </div>
                      <span style={{ color: "#475569", fontSize: "16px", flexShrink: 0 }}>{expanded ? "▲" : "▼"}</span>
                    </div>

                    {expanded && (
                      <div style={{
                        padding: "0 20px 18px",
                        borderTop: "1px solid #1e293b",
                        paddingTop: "16px",
                      }}>
                        <div style={{
                          background: "#0f172a",
                          borderRadius: "8px",
                          padding: "14px 16px",
                          marginBottom: "12px",
                        }}>
                          <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#64748b", marginBottom: "6px", letterSpacing: "1px" }}>RESOURCE</div>
                          <div style={{ color: "#cbd5e1", fontSize: "14px", fontFamily: "sans-serif" }}>{item.resource}</div>
                        </div>

                        <div style={{
                          background: "#0f1f0f",
                          border: "1px solid #14532d30",
                          borderRadius: "8px",
                          padding: "12px 16px",
                          marginBottom: "14px",
                        }}>
                          <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#16a34a", marginBottom: "6px", letterSpacing: "1px" }}>💡 HOW TO USE IT</div>
                          <div style={{ color: "#86efac", fontSize: "14px", fontFamily: "sans-serif", lineHeight: 1.6 }}>{item.note}</div>
                        </div>

                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            background: phase.color,
                            color: phase.accent,
                            padding: "8px 16px",
                            borderRadius: "6px",
                            fontSize: "13px",
                            fontFamily: "monospace",
                            fontWeight: "700",
                            textDecoration: "none",
                            letterSpacing: "0.5px",
                          }}
                        >
                          OPEN RESOURCE →
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}

        {/* Footer tip */}
        <div style={{
          background: "#111827",
          border: "1px dashed #334155",
          borderRadius: "12px",
          padding: "24px",
          marginTop: "20px",
          textAlign: "center",
        }}>
          <div style={{ fontSize: "20px", marginBottom: "8px" }}>🧭</div>
          <div style={{ fontSize: "13px", fontFamily: "monospace", color: "#64748b", letterSpacing: "1px", marginBottom: "8px" }}>THE META-PRINCIPLE</div>
          <p style={{ color: "#94a3b8", fontSize: "14px", fontFamily: "sans-serif", lineHeight: 1.7, margin: 0, maxWidth: "560px", marginLeft: "auto", marginRight: "auto" }}>
            When a new model or tool drops and everyone panics, ask yourself: <em style={{ color: "#e2e8f0" }}>"What do I need to understand to grasp why this works?"</em> — and go learn that. Foundations let you decode novelty fast. That's the edge.
          </p>
        </div>
      </div>
    </div>
  );
}