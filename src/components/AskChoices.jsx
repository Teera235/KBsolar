import React, { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { lineUrl } from '../line';
import { sendToQuote } from '../quote';

/**
 * Closing box for pages whose jobs are quoted one by one. The picks go into the LINE message, or into the quote form.
 * `groups`: [{ label, className, say(option, lang), options: [{ th, en, quote }] }], where `quote` holds matching form answers.
 */
const AskChoices = ({ title, intro, note, about, groups, className = '' }) => {
  const { t } = useLang();
  const [picks, setPicks] = useState({});
  const chosen = groups.map((g, i) => [g, picks[i]]).filter(([, o]) => o);
  const answers = chosen.map(([g, o]) => t(g.say(o.th, 'th'), g.say(o.en, 'en')));
  const message = [t(intro), ...answers, t(`ดูจากหน้า: ${about.th}`, `From the page: ${about.en}`)].join('\n');

  return (
    <section className={`bg-kb-peach text-kb-dark rounded-2xl p-6 sm:p-10 ${className}`}>
      <h2 className="text-2xl lg:text-3xl font-bold !leading-[1.35]">{t(title)}</h2>
      <div className="mt-6 space-y-6">
        {groups.map((g, i) => (
          <div key={g.label.en} role="group" aria-label={t(g.label)}>
            <p className="font-semibold">{t(g.label)}</p>
            <div className={`mt-3 grid gap-3 ${g.className}`}>
              {g.options.map((o) => (
                <button key={o.en} type="button" aria-pressed={picks[i] === o} onClick={() => setPicks({ ...picks, [i]: o })} className={`min-h-[3rem] rounded-xl px-2 py-2 font-semibold transition-colors ${picks[i] === o ? 'bg-kb-orange text-kb-dark' : 'bg-white text-kb-dark hover:bg-orange-100'}`}>
                  {t(o)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-lg text-gray-700 leading-relaxed">{t(note)}</p>
      <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
        <a href={lineUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-kb"><MessageCircle className="w-5 h-5" />{t('ส่งให้ครูบอลทาง LINE', 'Send to Kru Ball on LINE')}</a>
        <a href="tel:0872500566" className="btn-kb-ghost"><Phone className="w-5 h-5" />{t('โทร 087-250-0566', 'Call 087-250-0566')}</a>
      </div>
      <p className="mt-5 text-gray-700">
        {t('ไม่สะดวกตอนนี้ ', 'Not a good time? ')}
        <a href="/#contact" onClick={() => sendToQuote({ ...Object.assign({}, ...chosen.map(([, o]) => o.quote)), about: [t(about), ...answers].join(', ') })} className="inline-block py-2 font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4">
          {t('ฝากเบอร์ให้เราโทรกลับ', 'Leave your number and we will call back')}
        </a>
      </p>
    </section>
  );
};

export default AskChoices;
