import React, { useEffect, useRef } from 'react';

const SNIPPETS = [
  {
    lines: [
      [{ t: 'com', v: '# Python Programming' }],
      [{ t: 'key', v: 'def ' }, { t: 'fn', v: 'build_career' }, { t: '', v: '(skills):' }],
      [{ t: '', v: '    ' }, { t: 'key', v: 'for ' }, { t: '', v: 's in skills:' }],
      [{ t: '', v: '        practice(s, real_project=' }, { t: 'key', v: 'True' }, { t: '', v: ')' }],
      [{ t: '', v: '    ' }, { t: 'key', v: 'return ' }, { t: 'str', v: "'job-ready'" }]
    ]
  },
  {
    lines: [
      [{ t: 'com', v: '// Full Stack Web Development' }],
      [{ t: 'key', v: 'const ' }, { t: '', v: 'app = ' }, { t: 'fn', v: 'express' }, { t: '', v: '();' }],
      [{ t: '', v: 'app.' }, { t: 'fn', v: 'post' }, { t: '', v: "(" }, { t: 'str', v: "'/api/contact'" }, { t: '', v: ',' }],
      [{ t: '', v: '  validate, ' }, { t: 'fn', v: 'sendMail' }, { t: '', v: ');' }],
      [{ t: '', v: 'app.' }, { t: 'fn', v: 'listen' }, { t: '', v: '(5000);' }]
    ]
  },
  {
    lines: [
      [{ t: 'com', v: '# AI Development' }],
      [{ t: 'key', v: 'from ' }, { t: '', v: 'model ' }, { t: 'key', v: 'import ' }, { t: '', v: 'GenAI' }],
      [{ t: '', v: 'agent = ' }, { t: 'fn', v: 'GenAI' }, { t: '', v: '(trained_on=projects)' }],
      [{ t: '', v: 'agent.' }, { t: 'fn', v: 'deploy' }, { t: '', v: '(' }, { t: 'str', v: "'production'" }, { t: '', v: ')' }]
    ]
  }
];

const TYPE_SPEED = 18;
const LINE_PAUSE = 220;
const SNIPPET_PAUSE = 1800;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function renderTokens(container, tokens) {
  tokens.forEach((tok) => {
    const span = document.createElement('span');
    if (tok.t) span.className = `tok-${tok.t}`;
    span.textContent = tok.v;
    container.appendChild(span);
  });
}

export default function Terminal() {
  const bodyRef = useRef(null);
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;
    const container = bodyRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    async function typeLine(lineEl, tokens) {
      const fullText = tokens.map((t) => t.v).join('');
      let shown = '';
      for (let i = 0; i < fullText.length; i++) {
        if (cancelledRef.current) return;
        shown += fullText[i];
        lineEl.textContent = shown;
        await sleep(TYPE_SPEED);
      }
      lineEl.textContent = '';
      renderTokens(lineEl, tokens);
    }

    async function runLoop() {
      let snippetIndex = 0;

      if (prefersReducedMotion) {
        const snippet = SNIPPETS[0];
        container.innerHTML = '';
        snippet.lines.forEach((tokens) => {
          const lineEl = document.createElement('span');
          lineEl.className = 'line';
          renderTokens(lineEl, tokens);
          container.appendChild(lineEl);
        });
        return;
      }

      while (!cancelledRef.current) {
        const snippet = SNIPPETS[snippetIndex % SNIPPETS.length];
        container.innerHTML = '';

        for (const tokens of snippet.lines) {
          if (cancelledRef.current) return;
          const lineEl = document.createElement('span');
          lineEl.className = 'line';
          container.appendChild(lineEl);
          await typeLine(lineEl, tokens);
          await sleep(LINE_PAUSE);
        }

        if (cancelledRef.current) return;
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        container.appendChild(cursor);

        await sleep(SNIPPET_PAUSE);
        snippetIndex++;
      }
    }

    runLoop();

    return () => {
      cancelledRef.current = true;
    };
  }, []);

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span className="terminal-dot red"></span>
        <span className="terminal-dot yellow"></span>
        <span className="terminal-dot green"></span>
        <span className="terminal-title">trainee_project.py</span>
      </div>
      <div className="terminal-body" ref={bodyRef} aria-hidden="true"></div>
    </div>
  );
}
