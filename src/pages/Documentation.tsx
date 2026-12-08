import { useState, type KeyboardEvent } from "react";

type Doc = {
  title: string;
  desc: string;
  type: string;
  updated: string;
  category: string;
  size: string;
  href?: string;
  external?: boolean;
};

const REPOSITORY_URL = "https://github.com/Drones-dev/ANDY-8";
const DOCUMENT_BASE = `${import.meta.env.BASE_URL}documents/andy8/`;

const docs: Doc[] = [
  // Planning
  {
    title: "Project Plan",
    desc: "Scope, schedule, resource allocation and team responsibilities for the full project lifecycle.",
    type: "PDF",
    updated: "Dec 7, 2026",
    category: "Planning",
    size: "370 KB",
    href: `${DOCUMENT_BASE}andy8-project-plan.pdf`,
  },
  {
    title: "Gantt Chart",
    desc: "Visual schedule covering all phases from September through December 2026.",
    type: "PDF",
    updated: "Dec 7, 2026",
    category: "Planning",
    size: "226 KB",
    href: `${DOCUMENT_BASE}andy8-project-plan-gantt.pdf`,
  },
  {
    title: "Requirements Baseline",
    desc: "Functional and non-functional requirements with acceptance criteria and traceability matrix.",
    type: "PDF",
    updated: "Dec 7, 2026",
    category: "Planning",
    size: "402 KB",
    href: `${DOCUMENT_BASE}andy8-mesh-requirements.pdf`,
  },
  // Engineering
  {
    title: "System Architecture",
    desc: "Network topology, component interfaces, message flows and technology stack documentation.",
    type: "PDF",
    updated: "Dec 7, 2026",
    category: "Engineering",
    size: "299 KB",
    href: `${DOCUMENT_BASE}andy8-mesh-design.pdf`,
  },
  {
    title: "Development Document",
    desc: "Development record covering the ANDY-8 RED mesh telemetry project, team roles and implementation work.",
    type: "PDF",
    updated: "Dec 7, 2026",
    category: "Engineering",
    size: "348 KB",
    href: `${DOCUMENT_BASE}andy8-development-document.pdf`,
  },

  // Testing
  {
    title: "System Test Plan and Report",
    desc: "System test planning and reporting material for the distributed mesh telemetry project.",
    type: "PDF",
    updated: "Dec 7, 2026",
    category: "Testing",
    size: "517 KB",
    href: `${DOCUMENT_BASE}andy8-stp-str.pdf`,
  },
  // Final Delivery
  {
    title: "Prototype Presentation",
    desc: "November prototype deck covering the mesh concept, implementation, verified results and next steps.",
    type: "PDF",
    updated: "Dec 7, 2026",
    category: "Final Delivery",
    size: "1.4 MB",
    href: `${DOCUMENT_BASE}andy8-prototype-presentation.pdf`,
  },
  {
    title: "Project Selection",
    desc: "Project selection document covering the ANDY-8 distributed mesh telemetry topic and rationale.",
    type: "PDF",
    updated: "Dec 7, 2026",
    category: "Final Delivery",
    size: "147 KB",
    href: `${DOCUMENT_BASE}andy8-gad-selection.pdf`,
  },
  {
    title: "C-Day 2026 Research Poster",
    desc: "Official Kennesaw State University C-Day research poster.",
    type: "PDF",
    updated: "C-Day 2026",
    category: "Final Delivery",
    size: "External",
    href: "https://cmt3.research.microsoft.com/api/CDAY2026/Files/435",
    external: true,
  },
  {
    title: "Final Project Presentation Video",
    desc: "Final narrated presentation covering the project development approach and working demonstration.",
    type: "VIDEO",
    updated: "Dec 7, 2026",
    category: "Final Delivery",
    size: "YouTube",
    href: "https://www.youtube.com/watch?v=gzxkJG0dh1k",
    external: true,
  },
  {
    title: "GitHub Repository",
    desc: "Published website source, test suite, deployment workflow and project implementation files.",
    type: "REPO",
    updated: "Dec 5, 2026",
    category: "Final Delivery",
    size: "—",
  },
];

const categories = ["All", "Planning", "Engineering", "Testing", "Final Delivery"];

const catColors: Record<string, string> = {
  Planning: "#2491FF",
  Engineering: "#22C55E",
  Testing: "#F59E0B",
  "Final Delivery": "#A855F7",
};

const typeColors: Record<string, string> = {
  PDF: "#EF4444",
  VIDEO: "#EF4444",
  REPO: "#2491FF",
};

export default function Documentation({ navOffset }: { navOffset: string }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const moveCategory = (event: KeyboardEvent, index: number) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? categories.length - 1
          : (index + (event.key === "ArrowRight" ? 1 : -1) + categories.length) % categories.length;
    setActiveCategory(categories[next]);
    document.getElementById(`doc-tab-${next}`)?.focus();
  };

  const filtered = activeCategory === "All" ? docs : docs.filter((d) => d.category === activeCategory);

  const grouped = categories.slice(1).reduce<Record<string, Doc[]>>((acc, cat) => {
    const items = filtered.filter((d) => d.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {});

  return (
    <div className={`min-h-screen ${navOffset}`} style={{ backgroundColor: "#061426" }}>
      {/* Header */}
      <div className="border-b bg-grid" style={{ backgroundColor: "#0B1B30", borderColor: "rgba(148,163,184,0.12)" }}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: "#70B7FF" }}>
            Resources
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: "#F8FAFC" }}>
            Project Documentation
          </h1>
          <p className="text-base" style={{ color: "#A9B8CA" }}>
            Planning, engineering, testing and final delivery documents — CS 4850 · Fall 2026
          </p>
          <p className="text-xs mt-3 max-w-3xl" style={{ color: "#7F93AA" }}>
            The source documents, PDF exports, repository and final presentation video are available below.
          </p>
        </div>

        {/* Category filter */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto pb-px" role="tablist" aria-label="Document category filter">
            {categories.map((cat, index) => (
              <button
                key={cat}
                id={`doc-tab-${index}`}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                onKeyDown={(event) => moveCategory(event, index)}
                tabIndex={activeCategory === cat ? 0 : -1}
                className="px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors"
                style={{
                  borderColor: activeCategory === cat ? "#2491FF" : "transparent",
                  color: activeCategory === cat ? "#F8FAFC" : "#A9B8CA",
                  backgroundColor: "transparent",
                }}
              >
                {cat}
                {cat !== "All" && (
                  <span
                    className="ml-2 text-[10px] font-mono px-1 rounded"
                    style={{ backgroundColor: "rgba(148,163,184,0.1)", color: "#A9B8CA" }}
                  >
                    {docs.filter((d) => d.category === cat).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: catColors[cat] }} />
              <h2 className="text-base font-semibold" style={{ color: "#F8FAFC" }}>
                {cat}
              </h2>
              <span className="text-xs font-mono" style={{ color: "#A9B8CA" }}>
                {items.length} documents
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {items.map((doc) => (
                <DocCard key={doc.title} doc={doc} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DocCard({ doc }: { doc: Doc }) {
  const available = doc.type === "REPO" || Boolean(doc.href);
  const href = doc.type === "REPO" ? REPOSITORY_URL : doc.href;
  return (
    <div
      className="rounded-xl border p-4 flex flex-col gap-3 transition-all group"
      style={{ backgroundColor: "#0B1B30", borderColor: "rgba(148,163,184,0.12)" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(36,145,255,0.3)";
        (e.currentTarget as HTMLElement).style.backgroundColor = "#102640";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(148,163,184,0.12)";
        (e.currentTarget as HTMLElement).style.backgroundColor = "#0B1B30";
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded font-bold shrink-0"
          style={{
            backgroundColor: `${typeColors[doc.type] ?? "#2491FF"}18`,
            color: typeColors[doc.type] ?? "#2491FF",
          }}
        >
          {doc.type}
        </span>
        <span className="text-[10px] font-mono" style={{ color: "rgba(169,184,202,0.5)" }}>
          {available ? "AVAILABLE" : "AWAITING UPLOAD"}
        </span>
      </div>

      <div className="flex-1">
        <p className="text-sm font-semibold mb-1.5" style={{ color: "#F8FAFC" }}>
          {doc.title}
        </p>
        <p className="text-xs leading-relaxed" style={{ color: "#A9B8CA" }}>
          {doc.desc}
        </p>
      </div>

      <div
        className="flex items-center justify-between pt-2 border-t"
        style={{ borderColor: "rgba(148,163,184,0.08)" }}
      >
        <span className="text-[10px] font-mono" style={{ color: "rgba(169,184,202,0.5)" }}>
          {available ? doc.updated : "Not yet published"}
        </span>
        {available ? (
          <a
            href={href}
            target={doc.type === "REPO" || doc.external ? "_blank" : undefined}
            rel={doc.type === "REPO" || doc.external ? "noopener noreferrer" : undefined}
            download={doc.type === "REPO" || doc.external ? undefined : true}
            className="text-xs font-mono text-[#2491FF] hover:text-[#70B7FF]"
            aria-label={`View ${doc.title}`}
          >
            {doc.type === "REPO" || doc.external ? "View →" : "Download ↓"}
          </a>
        ) : (
          <span className="text-xs font-mono text-[#7F93AA]" aria-label={`${doc.title} is not yet available`}>
            Coming soon
          </span>
        )}
      </div>
    </div>
  );
}
