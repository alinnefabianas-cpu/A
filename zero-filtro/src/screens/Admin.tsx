/**
 * Painel do dono do jogo (endereço /painel). Protegido pela senha ADMIN_PASSWORD do servidor.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { API_BASE } from '../analytics.ts';
import { Button, Logo, cx } from '../components/ui.tsx';

interface DayStats {
  day: string;
  visits: number;
  visitsIos: number;
  visitors: number;
  roomsCreated: number;
  started: { online: number; local: number };
  finished: { online: number; local: number };
}
interface Report {
  days: DayStats[];
  now: { rooms: number; playing: number; players: number; connected: number };
}
interface Suggestion {
  id: number;
  kind: 'white' | 'black';
  text: string;
  author: string | null;
  status: 'new' | 'approved' | 'rejected';
  createdAt: number;
}

/* Cores validadas para fundo escuro (daltonismo e contraste) */
const C_ONLINE = '#2fa8d8';
const C_LOCAL = '#e0457f';
const C_NEUTRAL = '#8f86a3';

const PW_KEY = 'zf-admin';
const nf = new Intl.NumberFormat('pt-BR');
const fmtDay = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)}%` : '—');

async function api<T>(path: string, pw: string, body?: unknown): Promise<T> {
  const r = await fetch(`${API_BASE}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${pw}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json().catch(() => ({ ok: false, error: `Erro ${r.status}` }));
  if (!r.ok || !j.ok) throw new Error(j.error ?? `Erro ${r.status}`);
  return j as T;
}

export function Admin() {
  const [pw, setPw] = useState(() => {
    try {
      return localStorage.getItem(PW_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState('');
  const [range, setRange] = useState(30);
  const [report, setReport] = useState<Report | null>(null);
  const [sugs, setSugs] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(
    async (password = pw) => {
      setLoading(true);
      try {
        const [r, s] = await Promise.all([
          api<Report>(`/api/admin/report?days=${range}`, password),
          api<{ suggestions: Suggestion[] }>('/api/admin/suggestions', password),
        ]);
        setReport(r);
        setSugs(s.suggestions);
        setAuthed(true);
        setError('');
        try {
          localStorage.setItem(PW_KEY, password);
        } catch {
          /* ok */
        }
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    },
    [pw, range],
  );

  // entra direto se a senha já estiver salva; recarrega ao trocar o período
  useEffect(() => {
    if (pw) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [range]);

  // atualiza sozinho a cada minuto
  useEffect(() => {
    if (!authed) return;
    const t = setInterval(() => void load(), 60_000);
    return () => clearInterval(t);
  }, [authed, load]);

  if (!authed) {
    return (
      <main className="grid min-h-[100svh] place-items-center px-6">
        <form
          className="flex w-full max-w-xs flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            void load(pw);
          }}
        >
          <Logo size="sm" />
          <h1 className="font-display text-3xl uppercase">Painel</h1>
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Senha do painel"
            autoFocus
            className="rounded-xl bg-white/5 px-4 py-3 outline-none ring-1 ring-white/10 focus:ring-acid"
          />
          {error && <p className="text-sm text-hot">{error}</p>}
          <Button type="submit" disabled={!pw || loading}>
            {loading ? 'Entrando…' : 'Entrar'}
          </Button>
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <Logo size="sm" />
          <h1 className="font-display text-2xl uppercase">Painel</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-xl bg-white/5 p-1" role="group" aria-label="Período">
            {[7, 30, 90].map((d) => (
              <button
                key={d}
                onClick={() => setRange(d)}
                className={cx('rounded-lg px-3 py-1.5 text-sm font-semibold', range === d ? 'bg-paper text-ink' : 'text-paper/60 hover:text-paper')}
              >
                {d} dias
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              try {
                localStorage.removeItem(PW_KEY);
              } catch {
                /* ok */
              }
              setPw('');
              setAuthed(false);
            }}
            className="rounded-lg px-3 py-1.5 text-sm text-paper/50 hover:text-paper"
          >
            Sair
          </button>
        </div>
      </header>
      {error && <p className="mt-3 text-sm text-hot">{error}</p>}
      {report && <Dashboard report={report} />}
      <Suggestions items={sugs} pw={pw} onChange={setSugs} />
    </main>
  );
}

/* ---------- Números ---------- */
function Dashboard({ report }: { report: Report }) {
  const t = useMemo(() => {
    const sum = (f: (d: DayStats) => number) => report.days.reduce((n, d) => n + f(d), 0);
    return {
      visits: sum((d) => d.visits),
      ios: sum((d) => d.visitsIos),
      visitors: sum((d) => d.visitors),
      rooms: sum((d) => d.roomsCreated),
      startedOnline: sum((d) => d.started.online),
      startedLocal: sum((d) => d.started.local),
      finishedOnline: sum((d) => d.finished.online),
      finishedLocal: sum((d) => d.finished.local),
    };
  }, [report]);
  const started = t.startedOnline + t.startedLocal;
  const finished = t.finishedOnline + t.finishedLocal;
  const days = report.days;
  const active = [...days].reverse().filter((d) => d.visits + d.started.online + d.started.local + d.finished.online + d.finished.local + d.roomsCreated > 0);

  return (
    <>
      <section className="mt-6 flex flex-wrap gap-x-6 gap-y-1 rounded-2xl bg-white/[0.04] px-4 py-3 text-sm">
        <span className="font-bold text-acid">● Agora</span>
        <span>
          <b>{report.now.rooms}</b> <span className="text-paper/60">salas abertas</span>
        </span>
        <span>
          <b>{report.now.playing}</b> <span className="text-paper/60">partidas online em andamento</span>
        </span>
        <span>
          <b>{report.now.connected}</b> <span className="text-paper/60">jogadores conectados</span>
        </span>
      </section>

      <section className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile label="Acessos" value={t.visits} sub={`${nf.format(t.visitors)} visitantes (únicos por dia) · ${pct(t.ios, t.visits)} pelo app`} />
        <Tile label="Partidas criadas" value={started} sub={`${nf.format(t.startedOnline)} online · ${nf.format(t.startedLocal)} presencial`} />
        <Tile label="Partidas finalizadas" value={finished} sub={`${nf.format(t.finishedOnline)} online · ${nf.format(t.finishedLocal)} presencial`} />
        <Tile label="Taxa de conclusão" text={pct(finished, started)} sub={`${nf.format(t.rooms)} salas online criadas`} />
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <Panel title="Acessos por dia">
          <BarChart
            labels={days.map((d) => d.day)}
            series={[{ name: 'Acessos', color: C_NEUTRAL, values: days.map((d) => d.visits) }]}
            extra={(i) => [`${nf.format(days[i].visitors)} visitantes únicos`]}
          />
        </Panel>
        <Panel title="Partidas criadas por dia" legend>
          <BarChart
            labels={days.map((d) => d.day)}
            series={[
              { name: 'Online', color: C_ONLINE, values: days.map((d) => d.started.online) },
              { name: 'Presencial', color: C_LOCAL, values: days.map((d) => d.started.local) },
            ]}
            extra={(i) => [`${nf.format(days[i].finished.online + days[i].finished.local)} finalizadas`]}
          />
        </Panel>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 font-display text-lg uppercase">Dia a dia</h2>
        <div className="overflow-x-auto rounded-2xl bg-white/[0.03] ring-1 ring-white/10">
          <table className="w-full min-w-[640px] text-right text-sm tabular-nums">
            <thead className="text-xs uppercase tracking-wider text-paper/50">
              <tr className="border-b border-white/10">
                <th className="px-3 py-2 text-left font-semibold">Dia</th>
                <th className="px-3 py-2 font-semibold">Acessos</th>
                <th className="px-3 py-2 font-semibold">Visitantes</th>
                <th className="px-3 py-2 font-semibold">Criadas online</th>
                <th className="px-3 py-2 font-semibold">Criadas presencial</th>
                <th className="px-3 py-2 font-semibold">Finalizadas online</th>
                <th className="px-3 py-2 font-semibold">Finalizadas presencial</th>
              </tr>
            </thead>
            <tbody>
              {active.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-3 py-6 text-center text-paper/45">
                    Nenhuma atividade no período.
                  </td>
                </tr>
              )}
              {active.map((d) => (
                <tr key={d.day} className="border-b border-white/5 last:border-0">
                  <td className="px-3 py-2 text-left text-paper/70">{fmtDay(d.day)}</td>
                  <td className="px-3 py-2">{d.visits}</td>
                  <td className="px-3 py-2">{d.visitors}</td>
                  <td className="px-3 py-2">{d.started.online}</td>
                  <td className="px-3 py-2">{d.started.local}</td>
                  <td className="px-3 py-2">{d.finished.online}</td>
                  <td className="px-3 py-2">{d.finished.local}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-paper/40">
          Só aparecem os dias com atividade, no horário de Brasília. Partidas presenciais só são contadas quando o aparelho está com internet. A versão de teste do claude.ai não envia números.
        </p>
      </section>
    </>
  );
}

function Tile({ label, value, text, sub }: { label: string; value?: number; text?: string; sub: string }) {
  return (
    <div className="rounded-2xl bg-white/[0.05] p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-paper/50">{label}</p>
      <p className="mt-1 font-display text-3xl sm:text-4xl">{text ?? nf.format(value ?? 0)}</p>
      <p className="mt-1 text-xs text-paper/50">{sub}</p>
    </div>
  );
}

function Panel({ title, legend, children }: { title: string; legend?: boolean; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-coal p-4 ring-1 ring-white/10">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-base uppercase">{title}</h2>
        {legend && (
          <div className="flex gap-3 text-xs text-paper/70">
            <span className="flex items-center gap-1.5">
              <i className="h-2.5 w-2.5 rounded-sm" style={{ background: C_ONLINE }} /> Online
            </span>
            <span className="flex items-center gap-1.5">
              <i className="h-2.5 w-2.5 rounded-sm" style={{ background: C_LOCAL }} /> Presencial
            </span>
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

/* ---------- Gráfico de barras (empilhadas quando há mais de uma série) ---------- */
function BarChart({
  labels,
  series,
  extra,
}: {
  labels: string[];
  series: { name: string; color: string; values: number[] }[];
  extra?: (i: number) => string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const Wd = 600;
  const Ht = 220;
  const padL = 34;
  const padB = 22;
  const padT = 8;
  const n = labels.length;
  const totals = labels.map((_, i) => series.reduce((s, x) => s + x.values[i], 0));
  const rawMax = Math.max(1, ...totals);
  const step = niceStep(rawMax);
  const max = Math.ceil(rawMax / step) * step;
  const plotW = Wd - padL;
  const plotH = Ht - padB - padT;
  const slot = plotW / n;
  const barW = Math.max(2, Math.min(28, slot * 0.7));
  const y = (v: number) => padT + plotH - (v / max) * plotH;
  const ticks: number[] = [];
  for (let v = 0; v <= max; v += step) ticks.push(v);
  const every = Math.ceil(n / 8);

  return (
    <div ref={ref} className="relative" onMouseLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${Wd} ${Ht}`} className="h-auto w-full" role="img" aria-label={`Gráfico: ${series.map((s) => s.name).join(' e ')} por dia`}>
        {ticks.map((v) => (
          <g key={v}>
            <line x1={padL} x2={Wd} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,0.07)" strokeWidth={1} />
            <text x={padL - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill="rgba(244,239,230,0.45)">
              {v}
            </text>
          </g>
        ))}
        {labels.map((l, i) => {
          const cx0 = padL + slot * i + (slot - barW) / 2;
          let acc = 0;
          const segs = series
            .map((s) => {
              const v = s.values[i];
              const seg = { from: acc, to: acc + v, color: s.color };
              acc += v;
              return seg;
            })
            .filter((s) => s.to > s.from);
          return (
            <g key={l}>
              {hover === i && <rect x={padL + slot * i} y={padT} width={slot} height={plotH} fill="rgba(255,255,255,0.05)" />}
              {segs.map((s, k) => {
                const top = y(s.to);
                // 2px de espaço entre segmentos empilhados
                const bottom = y(s.from) - (k > 0 ? 2 : 0);
                const h = Math.max(1, bottom - top);
                const r = k === segs.length - 1 ? Math.min(4, barW / 2, h) : 0;
                return <path key={k} d={barPath(cx0, top, barW, h, r)} fill={s.color} />;
              })}
              {i % every === 0 && (
                <text x={padL + slot * i + slot / 2} y={Ht - 6} textAnchor="middle" fontSize="11" fill="rgba(244,239,230,0.45)">
                  {fmtDay(l)}
                </text>
              )}
              <rect
                x={padL + slot * i}
                y={0}
                width={slot}
                height={Ht}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                onTouchStart={() => setHover(i)}
              />
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute top-0 z-10 min-w-[9rem] rounded-xl bg-ink/95 px-3 py-2 text-xs shadow-xl ring-1 ring-white/15"
          style={{
            left: `${((padL + slot * hover + slot / 2) / Wd) * 100}%`,
            transform: `translateX(${hover > n / 2 ? '-105%' : '5%'})`,
          }}
        >
          <p className="mb-1 font-bold">{fmtDay(labels[hover])}</p>
          {series.map((s) => (
            <p key={s.name} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 text-paper/70">
                <i className="h-2 w-2 rounded-sm" style={{ background: s.color }} /> {s.name}
              </span>
              <b className="tabular-nums">{s.values[hover]}</b>
            </p>
          ))}
          {extra?.(hover).map((e) => (
            <p key={e} className="mt-1 text-paper/50">
              {e}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function niceStep(max: number) {
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const f = raw / mag;
  return Math.max(1, (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * mag);
}

/** Barra com só os cantos de cima arredondados. */
function barPath(x: number, y: number, w: number, h: number, r: number) {
  return `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`;
}

/* ---------- Sugestões ---------- */
function Suggestions({ items, pw, onChange }: { items: Suggestion[]; pw: string; onChange: (s: Suggestion[]) => void }) {
  const [tab, setTab] = useState<Suggestion['status']>('new');
  const [copied, setCopied] = useState(false);
  const list = items.filter((s) => s.status === tab);
  const count = (st: Suggestion['status']) => items.filter((s) => s.status === st).length;

  const setStatus = async (s: Suggestion, status: Suggestion['status']) => {
    onChange(items.map((x) => (x.id === s.id ? { ...x, status } : x)));
    try {
      await api(`/api/admin/suggestions/${s.id}`, pw, { status });
    } catch {
      onChange(items);
    }
  };

  const copyApproved = async () => {
    const approved = items.filter((s) => s.status === 'approved');
    const txt = [
      'Cartas brancas aprovadas:',
      ...approved.filter((s) => s.kind === 'white').map((s) => `- ${s.text}${s.author ? ` (${s.author})` : ''}`),
      '',
      'Cartas pretas aprovadas:',
      ...approved.filter((s) => s.kind === 'black').map((s) => `- ${s.text}${s.author ? ` (${s.author})` : ''}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(txt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sem permissão */
    }
  };

  const tabs: [Suggestion['status'], string][] = [
    ['new', 'Novas'],
    ['approved', 'Aprovadas'],
    ['rejected', 'Recusadas'],
  ];

  return (
    <section className="mt-10">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg uppercase">Cartas sugeridas</h2>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-xl bg-white/5 p-1">
            {tabs.map(([k, l]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={cx('rounded-lg px-3 py-1.5 text-sm font-semibold', tab === k ? 'bg-paper text-ink' : 'text-paper/60 hover:text-paper')}
              >
                {l} ({count(k)})
              </button>
            ))}
          </div>
          {tab === 'approved' && count('approved') > 0 && (
            <Button size="sm" onClick={copyApproved}>
              {copied ? 'Copiado!' : 'Copiar lista'}
            </Button>
          )}
        </div>
      </div>
      {list.length === 0 ? (
        <p className="rounded-2xl bg-white/[0.03] py-8 text-center text-sm text-paper/45">Nada por aqui.</p>
      ) : (
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {list.map((s) => (
            <li
              key={s.id}
              className={cx('flex flex-col gap-3 rounded-2xl p-4', s.kind === 'white' ? 'bg-paper text-ink' : 'bg-[#0f0e12] text-paper ring-1 ring-white/10')}
            >
              <p className="font-display leading-snug">{s.text}</p>
              <div className="mt-auto flex items-center justify-between gap-2 text-xs">
                <span className="opacity-60">
                  {s.kind === 'white' ? 'Branca' : 'Preta'} · {new Date(s.createdAt).toLocaleDateString('pt-BR')}
                  {s.author && ` · ${s.author}`}
                </span>
                <span className="flex gap-1.5">
                  {s.status !== 'approved' && (
                    <button onClick={() => setStatus(s, 'approved')} className="rounded-lg bg-acid px-2.5 py-1 font-bold text-ink">
                      ✓ Aprovar
                    </button>
                  )}
                  {s.status !== 'rejected' && (
                    <button onClick={() => setStatus(s, 'rejected')} className="rounded-lg bg-black/10 px-2.5 py-1 font-bold ring-1 ring-current/20">
                      ✕ Recusar
                    </button>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
