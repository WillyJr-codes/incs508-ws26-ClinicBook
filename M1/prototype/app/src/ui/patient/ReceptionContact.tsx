import { config } from '../../config';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';

/** How to reach reception. `plain` drops the box where it already sits inside a card. Used wherever a patient can no longer act online (R19, R40). */
export function ReceptionContact(props: { plain?: boolean }) {
  const { text, lang } = useApp();
  const t = text.common.reception;
  return (
    <div className={`flex items-start gap-3 ${props.plain ? 'pt-1' : 'rounded-2xl bg-soft p-4 shadow-[inset_0_0_0_1px_var(--line)]'}`}>
      <Icon name="phone" />
      <div className="text-[14px]">
        <b className="block font-semibold">{t.contact}</b>
        <span className="block">{t.phone(config.reception.phone)}</span>
        <span className="block">{t.hours(config.reception.hours[lang])}</span>
        {config.reception.isSample ? <span className="mt-1 block text-mut">{t.sample}</span> : null}
      </div>
    </div>
  );
}
