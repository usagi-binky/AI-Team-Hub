import { useMemo, useState } from "react";
import {
  Activity,
  ArrowUp,
  Check,
  ChevronDown,
  CircleHelp,
  FileText,
  LayoutPanelLeft,
  Menu,
  MoreHorizontal,
  Paperclip,
  Plus,
  Search,
  Settings2,
  Sparkles,
  Users,
  X,
} from "lucide-react";

const initialAgents = [
  { id: "muse", name: "Muse", provider: "Meta", role: "フレキシブル参加", color: "#8B5CF6", initials: "Mu", active: true },
  { id: "manus", name: "Manus", provider: "Manus", role: "フレキシブル参加", color: "#F06449", initials: "Ma", active: true },
  { id: "claude", name: "Claude", provider: "Anthropic", role: "フレキシブル参加", color: "#D97706", initials: "Cl", active: true },
  { id: "chatgpt", name: "ChatGPT", provider: "OpenAI", role: "フレキシブル参加", color: "#10A37F", initials: "G", active: true },
  { id: "gemini", name: "Gemini", provider: "Google", role: "フレキシブル参加", color: "#4285F4", initials: "Ge", active: true },
];

type Message = { id: number; author: string; provider?: string; text: string; time: string; color: string; kind?: "user" | "agent" | "system" };

const starterMessages: Message[] = [
  { id: 1, author: "Manus", provider: "実行・調査", text: "AI Team Hubへようこそ。5つのAIを同じテーブルに招待しています。まずは相談したいテーマを投げてください。", time: "13:05", color: "#F06449", kind: "agent" },
  { id: 2, author: "System", text: "共有コンテキストを読み込みました · 5 agents ready", time: "13:05", color: "#94A3B8", kind: "system" },
];

const mockAnswers = [
  { author: "Muse", provider: "今回の視点", color: "#8B5CF6", text: "まずは『AI同士が考えを持ち寄る机』という体験を前面に出すと、単なるチャットとの差が伝わりそうです。固定の担当を決めず、質問に応じて最初に思いついた視点から参加できます。" },
  { author: "Manus", provider: "今回の視点", color: "#F06449", text: "MVPでは、メンバー選択・共有コンテキスト・回答の統合の3点に絞るのがよさそうです。会話の流れを見て、その時に必要なAIが調査・整理・実行を柔軟に引き受ける設計にできます。" },
  { author: "Claude", provider: "今回の視点", color: "#D97706", text: "重要なのは、誰が何を根拠に言ったかを追えることです。固定役割ではなく、発言ごとに視点と参照情報を紐づけ、最後の統合回答では合意点と未検証点を分けると安心して使えます。" },
  { author: "ChatGPT", provider: "今回の視点", color: "#10A37F", text: "画面は左にAIメンバー、中央に会話、右に共有ノートという3ペインが適しています。ユーザーの入力を見て、各AIが自分にできる貢献を判断する流れが自然です。" },
  { author: "Gemini", provider: "今回の視点", color: "#4285F4", text: "最終回答には『次にやること』を1〜3件だけ添えると、会話が行動につながります。AIの担当を固定する代わりに、今回どの視点で参加したかを記録すると後から振り返れます。" },
];

export default function Home() {
  const [agents, setAgents] = useState(initialAgents);
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [input, setInput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [showMembers, setShowMembers] = useState(false);
  const [selectedTask, setSelectedTask] = useState("新規プロダクトのアイデア");
  const activeCount = agents.filter((agent) => agent.active).length;

  const activeAnswers = useMemo(() => mockAnswers.filter((answer) => agents.find((agent) => agent.name === answer.author)?.active), [agents]);

  const toggleAgent = (id: string) => setAgents((current) => current.map((agent) => agent.id === id ? { ...agent, active: !agent.active } : agent));

  const runTeam = () => {
    const text = input.trim();
    if (!text || isRunning || activeCount === 0) return;
    const now = new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });
    setMessages((current) => [...current, { id: Date.now(), author: "あなた", text, time: now, color: "#1F2937", kind: "user" }]);
    setInput("");
    setIsRunning(true);
    window.setTimeout(() => {
      const newMessages = activeAnswers.map((answer, index) => ({ id: Date.now() + index + 1, author: answer.author, provider: answer.provider, text: answer.text, time: now, color: answer.color, kind: "agent" as const }));
      setMessages((current) => [...current, ...newMessages, { id: Date.now() + 99, author: "Team synthesis", provider: "統合回答", text: `チームで検討しました。${text}について、まずは小さく試せるMVPを作り、${activeCount}名のAIの視点を比較しながら改善するのがよさそうです。次の一手は「役割を決める」「共有資料を1つ置く」「最初の検証タスクを実行する」の3つです。`, time: now, color: "#1F2937", kind: "agent" }]);
      setIsRunning(false);
    }, 900);
  };

  return (
    <div className="app-shell">
      <aside className="left-rail">
        <div className="brand"><div className="brand-mark"><i /><i /><i /><i /><i /></div><div><strong>AI TEAM</strong><span>HUB / 01</span></div></div>
        <div className="rail-label">WORKSPACES</div>
        <button className="workspace active"><span className="workspace-dot coral" />Product Lab <span className="workspace-count">5</span></button>
        <button className="workspace"><span className="workspace-dot gray" />Research room</button>
        <button className="workspace"><Plus size={14} /> 新しいワークスペース</button>
        <div className="rail-divider" />
        <div className="rail-label">TODAY</div>
        <button className="history-item active"><span className="history-time">13:05</span><span>AI協働サイトの試作</span></button>
        <button className="history-item"><span className="history-time">11:40</span><span>競合サービスの整理</span></button>
        <button className="history-item"><span className="history-time">昨日</span><span>新規事業ブレスト</span></button>
        <div className="rail-bottom"><button className="icon-text"><Settings2 size={16} />設定</button><button className="icon-text"><CircleHelp size={16} />ヘルプ</button></div>
      </aside>

      <main className="main-column">
        <header className="topbar"><div className="mobile-menu"><Menu size={20} /></div><div><div className="eyebrow">PRODUCT LAB / SESSION 01</div><h1>AI協働サイトの試作</h1></div><div className="top-actions"><div className="live-status"><span />LIVE MOCK MODE</div><button className="round-btn"><MoreHorizontal size={18} /></button></div></header>
        <div className="subbar"><div className="participant-line"><Users size={15} /><span>{activeCount} agents active</span><div className="mini-avatars">{agents.filter(a => a.active).map(agent => <span key={agent.id} style={{ background: agent.color }}>{agent.initials}</span>)}</div><button className="text-btn" onClick={() => setShowMembers(v => !v)}>メンバー管理 <ChevronDown size={14} /></button></div><div className="subbar-actions"><button className="icon-text"><Activity size={15} />Activity</button><button className="icon-text"><LayoutPanelLeft size={15} />Split view</button></div></div>
        {showMembers && <div className="member-popover"><div className="popover-note">担当は固定せず、会話ごとに変わります</div>{agents.map(agent => <button key={agent.id} className="member-toggle" onClick={() => toggleAgent(agent.id)}><span className="agent-dot" style={{ background: agent.color }} /><span><b>{agent.name}</b><small>{agent.role}</small></span><span className={`switch ${agent.active ? "on" : ""}`}><span /></span></button>)}</div>}

        <section className="conversation">
          <div className="date-rule"><span>DEC 22, 2026</span></div>
          {messages.map(message => message.kind === "system" ? <div className="system-message" key={message.id}><Check size={14} />{message.text}<span>{message.time}</span></div> : <article className={`message ${message.kind === "user" ? "user-message" : ""}`} key={message.id}><div className="avatar" style={{ background: message.color }}>{message.kind === "user" ? "Y" : message.author.slice(0, 2)}</div><div className="message-body"><div className="message-meta"><b>{message.author}</b>{message.provider && <span className="role-tag">{message.provider}</span>}<span>{message.time}</span></div><p>{message.text}</p>{message.author === "Team synthesis" && <div className="synthesis-note"><Sparkles size={14} />5つの視点を統合 · 合意度 86%</div>}</div></article>)}
          {isRunning && <div className="thinking"><span className="thinking-dots"><i /><i /><i /></span><b>AIチームが考えています</b><span>役割分担して回答を準備中</span></div>}
          <div className="suggestion-row"><span>TRY ASKING</span><button onClick={() => setInput("このアイデアの最初の一歩をチームで考えて")}>このアイデアの最初の一歩は？ <ArrowUp size={13} /></button><button onClick={() => setInput("各AIの視点の違いを整理して")}>視点の違いを整理して <ArrowUp size={13} /></button></div>
        </section>
        <div className="composer-wrap"><div className="composer"><button className="attach"><Paperclip size={18} /></button><input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") runTeam(); }} placeholder="チームに依頼する…" /><button className="send-btn" onClick={runTeam} disabled={isRunning || !input.trim()}><ArrowUp size={18} /></button></div><div className="composer-foot"><span><span className="kbd">⌘</span> + Enter で送信</span><span>Mock mode · API接続なし</span></div></div>
      </main>

      <aside className="context-panel"><div className="context-head"><div><div className="eyebrow">SHARED CONTEXT</div><h2>作業メモ</h2></div><button className="round-btn"><MoreHorizontal size={18} /></button></div><div className="context-tabs"><button className="active">概要</button><button>資料 <span>3</span></button><button>タスク <span>2</span></button></div><div className="context-content"><section className="context-section"><div className="section-label"><span className="section-number">01</span> CURRENT BRIEF</div><h3>AI同士が協働するチャット体験</h3><p>複数のAIを同じチームに招待し、役割分担しながら一つの課題に取り組む。</p><button className="edit-btn">編集する</button></section><section className="context-section"><div className="section-label"><span className="section-number">02</span> ACTIVE TASK</div><div className="task-card"><div className="task-check"><Check size={13} /></div><div><b>{selectedTask}</b><span>チームで検討中</span></div></div><button className="add-task"><Plus size={14} /> タスクを追加</button></section><section className="context-section"><div className="section-label"><span className="section-number">03</span> REFERENCES</div><div className="reference"><FileText size={16} /><span><b>product-brief.md</b><small>最終更新 12分前</small></span><MoreHorizontal size={16} /></div><div className="reference"><Search size={16} /><span><b>市場調査ノート</b><small>Manusが追加</small></span><MoreHorizontal size={16} /></div></section><section className="connection-card"><div className="connection-icon"><Sparkles size={17} /></div><div><b>実APIを接続する</b><p>APIキーを登録すると、各AIの回答を実際のモデルに切り替えられます。</p><button>接続設定を見る <ArrowUp size={13} /></button></div></section></div><div className="context-footer"><span className="secure-dot" />データはこのワークスペース内で共有されています</div></aside>
    </div>
  );
}
