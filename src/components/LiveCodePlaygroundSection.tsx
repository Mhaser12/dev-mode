import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Play, RotateCcw, Terminal } from 'lucide-react';
import { PLAYGROUND_CHALLENGES } from '../data/devmodeV2Data';

interface ConsoleMessage {
  id: string;
  level: 'log' | 'warn' | 'error' | 'info';
  text: string;
}

const CHANNEL_ID = 'devmode-sandbox-v2';

function buildSandboxedDocument(html: string, css: string, js: string, nonce: string): string {
  const safeJs = js.replace(/<\/script>/gi, '<\\/script>');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: https:;" />
<style>${css}</style>
</head>
<body>
${html}
<script>
(function() {
  var send = function(level, args) {
    try {
      var text = Array.prototype.slice.call(args).map(function(item) {
        if (typeof item === 'object' && item !== null) {
          try { return JSON.stringify(item); } catch (e) { return String(item); }
        }
        return String(item);
      }).join(' ');
      parent.postMessage({ channel: '${CHANNEL_ID}', nonce: '${nonce}', level: level, text: text }, '*');
    } catch (err) {}
  };
  ['log', 'warn', 'error', 'info'].forEach(function(lvl) {
    var orig = console[lvl];
    console[lvl] = function() {
      send(lvl, arguments);
      if (orig) orig.apply(console, arguments);
    };
  });
  window.onerror = function(msg, _src, line) {
    send('error', [msg + (line ? ' (line ' + line + ')' : '')]);
  };
  try {
    ${safeJs}
  } catch (err) {
    send('error', [err && err.message ? err.message : String(err)]);
  }
})();
</script>
</body>
</html>`;
}

function LineNumberedEditor({
  id,
  label,
  value,
  onChange,
  accentClass,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  accentClass: string;
}) {
  const lineCount = Math.max(8, value.split('\n').length);

  return (
    <div className="flex flex-col border border-[#262626] bg-[#0B0B0B]">
      <div className="flex items-center justify-between border-b border-[#262626] bg-[#141414] px-3 py-2">
        <label htmlFor={id} className={`font-mono text-[11px] font-bold uppercase tracking-[0.12em] ${accentClass}`}>
          {label}
        </label>
        <span className="font-mono text-[10px] text-[#787670] tabular-nums">{lineCount} lines</span>
      </div>
      <div className="flex min-h-[210px] flex-1">
        <div
          aria-hidden="true"
          className="select-none border-r border-[#1E1E1E] bg-[#090909] px-2.5 py-3 text-right font-mono text-[11px] leading-5 text-[#55534E] tabular-nums"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="w-full flex-1 resize-none bg-transparent p-3 font-mono text-xs leading-5 text-[#F5F3EE] focus:outline-none"
        />
      </div>
    </div>
  );
}

export function LiveCodePlaygroundSection() {
  const [challengeId, setChallengeId] = useState(PLAYGROUND_CHALLENGES[0].id);
  const initialChallenge =
    PLAYGROUND_CHALLENGES.find((c) => c.id === challengeId) ?? PLAYGROUND_CHALLENGES[0];

  const [html, setHtml] = useState(initialChallenge.html);
  const [css, setCss] = useState(initialChallenge.css);
  const [js, setJs] = useState(initialChallenge.js);
  const [runNonce, setRunNonce] = useState(() => `run-${Date.now()}`);
  const [submittedDoc, setSubmittedDoc] = useState(() =>
    buildSandboxedDocument(initialChallenge.html, initialChallenge.css, initialChallenge.js, `run-${Date.now()}`),
  );
  const [logs, setLogs] = useState<ConsoleMessage[]>([]);
  const [copied, setCopied] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const activeNonceRef = useRef(runNonce);

  const currentChallenge = useMemo(
    () => PLAYGROUND_CHALLENGES.find((c) => c.id === challengeId) ?? PLAYGROUND_CHALLENGES[0],
    [challengeId],
  );

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;
      if (data.channel !== CHANNEL_ID || data.nonce !== activeNonceRef.current) return;
      const level = ['log', 'warn', 'error', 'info'].includes(data.level) ? data.level : 'log';
      const text = typeof data.text === 'string' ? data.text.slice(0, 600) : String(data.text ?? '');
      setLogs((prev) => [
        ...prev.slice(-39),
        { id: `m-${Date.now()}-${Math.random()}`, level, text },
      ]);
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const execute = (nextHtml = html, nextCss = css, nextJs = js) => {
    const nonce = `run-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    activeNonceRef.current = nonce;
    setRunNonce(nonce);
    setLogs([]);
    setSubmittedDoc(buildSandboxedDocument(nextHtml, nextCss, nextJs, nonce));
  };

  const handleLoadChallenge = (id: string) => {
    const ch = PLAYGROUND_CHALLENGES.find((c) => c.id === id);
    if (!ch) return;
    setChallengeId(id);
    setHtml(ch.html);
    setCss(ch.css);
    setJs(ch.js);
    execute(ch.html, ch.css, ch.js);
  };

  const handleCopyAll = async () => {
    const combined = `<!-- HTML -->\n${html}\n\n/* CSS */\n${css}\n\n// JS\n${js}`;
    try {
      await navigator.clipboard.writeText(combined);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="code-playground"
      className="border-b border-[#262626] bg-[#111111] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#262626] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF4D00]">
              04C. Sandboxed Code Studio
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline mt-4 font-display text-[clamp(3rem,6.8vw,6rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3EE]"
            >
              CODE. BREAK. REBUILD.
            </motion.h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9D9B95]">
            Edit HTML, CSS, and JavaScript live. Preview code executes exclusively inside a
            strictly sandboxed iframe isolated from the main portfolio.
          </p>
        </div>

        {/* Challenge Preset Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {PLAYGROUND_CHALLENGES.map((ch) => (
              <button
                key={ch.id}
                type="button"
                aria-pressed={challengeId === ch.id}
                onClick={() => handleLoadChallenge(ch.id)}
                className={`border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  challengeId === ch.id
                    ? 'border-[#C6FF00] bg-[#C6FF00] font-bold text-[#090909]'
                    : 'border-[#262626] bg-[#090909] text-[#C8C6BE] hover:border-[#F5F3EE]'
                }`}
              >
                {ch.number} · {ch.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => execute()}
              className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#C6FF00] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#090909] hover:bg-[#F5F3EE]"
            >
              <Play size={13} aria-hidden="true" />
              Run Code
            </button>
            <button
              type="button"
              onClick={() => handleLoadChallenge(currentChallenge.id)}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#262626] px-4 py-2 font-mono text-[11px] uppercase text-[#C8C6BE] hover:border-[#F5F3EE]"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset
            </button>
            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#262626] px-4 py-2 font-mono text-[11px] uppercase text-[#F5F3EE] hover:border-[#C6FF00]"
            >
              {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy Code'}
            </button>
          </div>
        </div>

        <p className="mt-4 font-mono text-xs text-[#9D9B95]">{currentChallenge.summary}</p>

        {/* Three Editor Panels */}
        <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-3">
          <LineNumberedEditor
            id="editor-html"
            label="HTML"
            value={html}
            onChange={setHtml}
            accentClass="text-[#FF4D00]"
          />
          <LineNumberedEditor
            id="editor-css"
            label="CSS"
            value={css}
            onChange={setCss}
            accentClass="text-[#C6FF00]"
          />
          <LineNumberedEditor
            id="editor-js"
            label="JavaScript"
            value={js}
            onChange={setJs}
            accentClass="text-[#F5F3EE]"
          />
        </div>

        {/* Sandboxed Live Preview + Console */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="border border-[#262626] bg-[#090909] lg:col-span-8">
            <div className="flex items-center justify-between border-b border-[#262626] bg-[#141414] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292]">
              <span>Sandboxed Preview</span>
              <span className="text-[#C6FF00]">sandbox=&quot;allow-scripts&quot;</span>
            </div>
            <iframe
              key={runNonce}
              ref={iframeRef}
              title="Live code playground preview"
              sandbox="allow-scripts"
              srcDoc={submittedDoc}
              className="h-[290px] w-full bg-[#090909]"
            />
          </div>

          <div className="flex flex-col border border-[#262626] bg-[#090909] lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#262626] bg-[#141414] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292]">
              <span className="inline-flex items-center gap-1.5">
                <Terminal size={12} className="text-[#C6FF00]" aria-hidden="true" />
                Console Output
              </span>
              <button
                type="button"
                onClick={() => setLogs([])}
                className="text-[#929292] hover:text-[#F5F3EE]"
              >
                Clear
              </button>
            </div>
            <div
              aria-live="polite"
              data-testid="playground-console"
              className="h-[290px] overflow-y-auto p-4 font-mono text-[11px] leading-relaxed"
            >
              {logs.length === 0 ? (
                <p className="text-[#6E6C66]">
                  Interact with the preview or call console.log() to inspect output.
                </p>
              ) : (
                logs.map((entry) => (
                  <p
                    key={entry.id}
                    className={`mb-2 break-words border-b border-[#181818] pb-1.5 ${
                      entry.level === 'error'
                        ? 'text-[#FF4D00]'
                        : entry.level === 'warn'
                          ? 'text-amber-300'
                          : 'text-[#C6FF00]'
                    }`}
                  >
                    <span className="mr-2 uppercase text-[#787670]">[{entry.level}]</span>
                    {entry.text}
                  </p>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
