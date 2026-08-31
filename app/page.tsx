import { useEffect, useMemo, useState } from "react";
import { ArrowDown, CircleDot, Copy, MessageCircleWarning, Search, Share2, Sparkles } from "lucide-react";

type Dialogue = { speaker: "developer" | "expert" | "aside"; text: string };
type Theme = "context" | "alignment" | "vibe" | "promptfluencer" | "slop" | "brutalist";

const themes: { id: Theme; name: string; description: string }[] = [
  { id: "context", name: "Context Window Chic", description: "Brutalist, expensive, nearly out of tokens" },
  { id: "alignment", name: "Enterprise Alignment Beige", description: "Board-approved innovation theatre" },
  { id: "vibe", name: "Vibe Coder After Dark", description: "Ship first, understand never" },
  { id: "promptfluencer", name: "Promptfluencer Pro Max", description: "Building in public, thinking in gradients" },
  { id: "slop", name: "Premium Artisanal Slop", description: "Locally sourced gradients, zero discernment" },
  { id: "brutalist", name: "Unaligned Brutalism", description: "No gradients. No guardrails. No stakeholder empathy" },
];
const reactions = ["I feel seen", "This attacked me personally", "Needs more context", "My agent says it’s done"];

function parseStory(markdown: string): Dialogue[] {
  return markdown.split(/\n\s*\n/).map((block) => block.trim()).filter((block) => block && !block.startsWith("# ") && block !== "---").map((block) => {
    const expert = block.startsWith("**") && block.endsWith("**");
    const aside = block.startsWith("*") && block.endsWith("*") && !expert;
    return { speaker: expert ? "expert" : aside ? "aside" : "developer", text: block.replace(/^\*\*|\*\*$/g, "").replace(/^\*|\*$/g, "") };
  });
}

export default function Home() {
  const [story, setStory] = useState<Dialogue[]>([]);
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = window.localStorage.getItem("ai-personality");
    return themes.find((item) => item.id === savedTheme)?.id ?? "vibe";
  });
  const [themesOpen, setThemesOpen] = useState(false);
  const [reaction, setReaction] = useState(() => window.localStorage.getItem("ai-reaction") ?? "");
  const [shareStatus, setShareStatus] = useState("Distribute the slop");

  useEffect(() => {
    void fetch(`${import.meta.env.BASE_URL}story.md`).then((response) => response.text()).then((markdown) => setStory(parseStory(markdown)));
  }, []);

  const filteredStory = useMemo(() => story.filter((line) => line.text.toLowerCase().includes(query.toLowerCase())), [story, query]);

  const react = (value: string) => {
    const nextReaction = reaction === value ? "" : value;
    setReaction(nextReaction);
    window.localStorage.setItem("ai-reaction", nextReaction);
  };

  const share = async () => {
    const shareData = { title: "How it feels to build software with AI in 2026", text: "One blue button. An absolutely catastrophic amount of context.", url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareStatus("Slop distributed successfully");
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus("Link copied. Alignment achieved");
      }
    } catch {
      setShareStatus("Distribution cancelled by a human");
    }
  };

  return (
    <main data-theme={theme}>
      <nav className="site-nav">
        <a className="brand" href="#top" aria-label="Back to the beginning"><CircleDot size={18} /><span>THE BUTTON INCIDENT</span></a>
        <span className="nav-status"><span /> INCIDENT IN PROGRESS</span>
      </nav>
      {!themesOpen && <button className="slop-beacon" onClick={() => setThemesOpen(true)}><span>✨ NEW! ✨</span><strong>PERSONALISE<br />YOUR SLOP</strong><b>→</b></button>}
      <div className={`theme-picker ${themesOpen ? "open" : ""}`}>
        <button className="theme-trigger" onClick={() => setThemesOpen((open) => !open)} aria-expanded={themesOpen}><Sparkles size={18} /><span>AI PERSONALITY</span><strong>{themes.find((item) => item.id === theme)?.name}</strong></button>
        {themesOpen && <div className="theme-menu"><p>CHOOSE YOUR HIGH-AGENCY AESTHETIC</p>{themes.map((item) => <button key={item.id} className={theme === item.id ? "active" : ""} onClick={() => { setTheme(item.id); window.localStorage.setItem("ai-personality", item.id); setThemesOpen(false); }}><span>{item.name}</span><small>{item.description}</small></button>)}</div>}
      </div>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="eyebrow"><Sparkles size={15} /> A COMPLETELY NORMAL DAY IN 2026</div>
        <h1>How it feels to build<br />software <em>with AI in 2026</em></h1>
        <p className="dek">One developer. One blue button. One tiny API call.<br />An absolutely catastrophic amount of context.</p>
        <p className="hero-note"><em>No foundation models were trained during the writing of this article.</em><br />Three agents did, however, announce that they had completed it. None of them had.</p>
        <p className="inspiration">A ten-years-later homage to <a href="https://hackernoon.com/how-it-feels-to-learn-javascript-in-2016-d3a717dd577f" target="_blank" rel="noreferrer">How it feels to learn JavaScript in 2016 ↗</a></p>
        <a href="#article" className="read-cta">Start reading the article <ArrowDown size={18} /></a>
      </section>
      <article className="article" id="article">
        <header className="article-header"><p className="chapter">THE COMPLETE STORY</p><h2>It starts with<br />a button.</h2><p>Read from the beginning, or search the conversation for your favourite piece of 2026 nonsense.</p></header>
        <div className="article-layout">
          <aside className="article-tools"><label><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the article…" /></label><p>{filteredStory.length} exchanges in context</p><a href="#top">Back to the title ↑</a></aside>
          <div className="article-lines">
            {filteredStory.map((line, index) => <div className={`article-line ${line.speaker}`} key={`${index}-${line.text}`}><span>{line.speaker === "expert" ? "AI FRIEND" : line.speaker === "aside" ? "SYSTEM" : "DEVELOPER"}</span><p>{line.text}</p></div>)}
          </div>
        </div>
      </article>
      <section className="engagement">
        <div className="engagement-heading"><p className="chapter">MANDATORY HUMAN-IN-THE-LOOP CHECKPOINT</p><h2>Post-deployment<br />validation ritual</h2><p>Did this create value, unlock synergy, or merely remind you of Tuesday?</p></div>
        <div className="reaction-grid">{reactions.map((value) => <button key={value} className={reaction === value ? "selected" : ""} onClick={() => react(value)}><span>{reaction === value ? "✓" : "○"}</span>{value}</button>)}</div>
        <div className="engagement-actions">
          <button onClick={share}><Share2 /> <span>{shareStatus}<small>Before a newer model deprecates the joke</small></span></button>
          <button onClick={() => navigator.clipboard.writeText(window.location.href).then(() => setShareStatus("Link copied. You are the distribution layer"))}><Copy /> <span>Copy the context window<small>Paste irresponsibly</small></span></button>
          <a href="https://github.com/nbarrett/how-it-feels-to-build-software-with-ai-in-2026/issues/new?title=Hallucination%20report&body=The%20article%20confidently%20claimed%20that..." target="_blank" rel="noreferrer"><MessageCircleWarning /> <span>Report a hallucination<small>Open a deeply aligned GitHub issue</small></span></a>
        </div>
        <p className="engagement-disclaimer">Engagement metrics are stored locally because the cloud has suffered enough.</p>
      </section>
      <footer><span>No foundation models were trained during the making of this website.</span><span>Three agents did announce completion. None had finished.</span><a href="#top">RESTART INCIDENT ↑</a></footer>
    </main>
  );
}
