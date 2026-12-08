/** Formulário para os jogadores sugerirem cartas novas (vão para o painel). */
import { useState } from 'react';
import { postJson } from '../analytics.ts';
import { LOCAL_ONLY } from '../config.ts';
import { Button, Sheet, cx } from './ui.tsx';

export const CAN_SUGGEST = !LOCAL_ONLY;

export function SuggestSheet({ open, onClose, notify }: { open: boolean; onClose: () => void; notify: (m: string) => void }) {
  const [kind, setKind] = useState<'white' | 'black'>('white');
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const send = async () => {
    if (text.trim().length < 3) return setError('Escreva a carta.');
    setSending(true);
    setError('');
    try {
      const r = await postJson('/api/suggestions', { kind, text: text.trim(), author: author.trim() });
      if (!r.ok) return setError(r.error ?? 'Não deu para enviar. Tente de novo.');
      setText('');
      onClose();
      notify('Valeu! Se for aprovada, ela entra no jogo. 🃏');
    } catch {
      setError('Sem conexão com o servidor. Tente de novo.');
    } finally {
      setSending(false);
    }
  };

  const tab = (k: 'white' | 'black', label: string) => (
    <button
      onClick={() => setKind(k)}
      className={cx('flex-1 rounded-xl py-2.5 font-display text-sm uppercase transition', kind === k ? 'bg-paper text-ink' : 'text-paper/60 hover:text-paper')}
    >
      {label}
    </button>
  );

  return (
    <Sheet open={open} onClose={onClose} title="Sugerir carta">
      <div className="flex flex-col gap-4">
        <p className="text-sm text-paper/65">Mande a sua pior ideia. As melhores entram no jogo, com crédito para você.</p>
        <div className="flex gap-1 rounded-2xl bg-white/5 p-1">
          {tab('white', 'Branca · resposta')}
          {tab('black', 'Preta · pergunta')}
        </div>
        <div className={cx('rounded-2xl p-5 transition-colors', kind === 'white' ? 'bg-paper text-ink' : 'bg-[#0f0e12] text-paper ring-1 ring-white/10')}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 160))}
            rows={4}
            maxLength={160}
            placeholder={kind === 'white' ? 'Ex.: Um coach de relacionamento que mora com a mãe.' : 'Ex.: Meu terapeuta pediu demissão depois que eu contei sobre ____.'}
            className="w-full resize-none bg-transparent font-display text-lg leading-snug outline-none placeholder:opacity-40"
          />
          <p className="text-right text-xs opacity-50">{text.length}/160</p>
        </div>
        {kind === 'black' && <p className="-mt-2 text-xs text-paper/50">Dica: use quatro sublinhados ____ para marcar onde entra a resposta, ou escreva uma pergunta.</p>}
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="text-paper/60">Seu @ no Instagram ou TikTok (opcional, para o crédito)</span>
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value.slice(0, 40))}
            placeholder="@seuperfil"
            className="rounded-xl bg-white/5 px-4 py-3 outline-none ring-1 ring-white/10 focus:ring-acid"
          />
        </label>
        {error && <p className="text-sm text-hot">{error}</p>}
        <Button size="lg" onClick={send} disabled={sending}>
          {sending ? 'Enviando…' : 'Enviar sugestão'}
        </Button>
      </div>
    </Sheet>
  );
}
