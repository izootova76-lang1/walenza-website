import { useId, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Arrow } from './UI';

/** Local UI prototype. No endpoint, persistence, analytics or submission logging. */
export default function LocalRequestForm({ context, director }: { context?: string; director: boolean }) {
 const id = useId();
 const [name, setName] = useState(''), [phone, setPhone] = useState('');
 const [channel, setChannel] = useState('call'), [consent, setConsent] = useState(false);
 const [errors, setErrors] = useState<{name?: string; phone?: string; consent?: string}>({});
 const [checked, setChecked] = useState(false);
 const nameInput = useRef<HTMLInputElement>(null), phoneInput = useRef<HTMLInputElement>(null);
 function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setChecked(false);
  const digits = phone.replace(/\D/g, '');
  const next = {
   name: !name.trim() ? 'Укажите, как к вам обращаться.' : undefined,
   phone: !/^[78]\d{10}$/.test(digits) ? 'Укажите российский номер: +7 и ещё 10 цифр.' : undefined,
   consent: !consent ? 'Для продолжения нужно отдельное согласие.' : undefined,
  };
  setErrors(next);
  if (next.name) nameInput.current?.focus();
  else if (next.phone) phoneInput.current?.focus();
  else if (!next.consent) setChecked(true);
 }
 function edit() { setChecked(false); }
 return <form className="local-request-form" noValidate onSubmit={submit}>
  <p className="local-form-notice" id={`${id}-demo`}>Форма пока не отправляет заявки. Для проверки используйте только вымышленные данные.</p>
  {context && <p className="request-context">Выбранное решение: <strong>{context}</strong></p>}
  {director && <p>Отправка обращения директору пока недоступна.</p>}
  <div className="local-form-field"><label htmlFor={`${id}-name`}>Имя</label>
   <input ref={nameInput} id={`${id}-name`} name="name" autoComplete="off" maxLength={80} required value={name} onChange={event => { setName(event.target.value); edit(); }} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${id}-name-error` : undefined} />
   {errors.name && <span className="local-form-error" id={`${id}-name-error`}>{errors.name}</span>}
  </div>
  <div className="local-form-field"><label htmlFor={`${id}-phone`}>Телефон</label>
   <input ref={phoneInput} id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="off" maxLength={24} placeholder="+7 (___) ___-__-__" required value={phone} onChange={event => { setPhone(event.target.value); edit(); }} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? `${id}-phone-error` : undefined} />
   {errors.phone && <span className="local-form-error" id={`${id}-phone-error`}>{errors.phone}</span>}
  </div>
  <fieldset className="local-form-channels"><legend>Предпочтительный способ связи</legend>
   <label><input type="radio" name={`${id}-channel`} value="call" checked={channel === 'call'} onChange={() => { setChannel('call'); edit(); }} /> Звонок</label>
   <label><input type="radio" name={`${id}-channel`} value="max" checked={channel === 'max'} onChange={() => { setChannel('max'); edit(); }} /> MAX</label>
   <p>Связь через MAX пока недоступна.</p>
  </fieldset>
  <div className="local-form-consent"><label htmlFor={`${id}-consent`}>
   <input id={`${id}-consent`} name="consent" type="checkbox" required checked={consent} onChange={event => { setConsent(event.target.checked); edit(); }} aria-describedby={`${id}-legal${errors.consent ? ` ${id}-consent-error` : ''}`} />
   <span>Даю согласие на обработку персональных данных для ответа на заявку</span></label>
   <div id={`${id}-legal`}><Link to="/consent" target="_blank" rel="noopener noreferrer">Текст согласия ↗</Link><Link to="/privacy" target="_blank" rel="noopener noreferrer">Политика обработки персональных данных ↗</Link></div>
   {errors.consent && <p className="local-form-error" id={`${id}-consent-error`}>{errors.consent}</p>}
  </div>
  <button type="submit" className="button local-form-submit" disabled={!consent}>Проверить заявку <Arrow /></button>
  <p className="local-form-result" role="status" aria-live="polite">{checked ? 'Заявка не отправлена. Поля прошли локальную проверку. Данные не сохранены; при закрытии окна они будут очищены.' : 'Передача и сохранение данных отключены.'}</p>
 </form>;
}
