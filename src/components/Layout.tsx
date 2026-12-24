import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { contacts, navigation, primaryNavigation, type ContactIntent, type OpenContact } from '../data/content';
import { Arrow } from './UI';
import { Brand } from './Brand';
import LocalRequestForm from './LocalRequestForm';
export function Header({ onContact }: { onContact: OpenContact }) {
 const [open, setOpen] = useState(false);
 const location = useLocation(); const toggleRef = useRef<HTMLButtonElement>(null);
 useEffect(() => { setOpen(false); }, [location.pathname, location.search, location.hash]);
 return <><a className="skip-link" href="#main" onClick={event => { event.preventDefault(); document.getElementById('main')?.focus(); document.getElementById('main')?.scrollIntoView(); }}>К содержимому</a>
 <header className="site-header"><div className="header-top container">
  <Link className="logo" to="/" aria-label="WALENZA — главная">WALENZA<span>мебель, которая становится домом</span></Link>
  <div className="header-address"><p>{contacts.address}</p><span>Часы работы: {contacts.hours}</span></div>
  <div className="header-phones"><a className="primary-phone" href={contacts.phoneHref}>{contacts.phone}</a><a href={contacts.extraPhoneHref}>{contacts.extraPhone}</a></div>
  <div className="header-actions"><button className="button" onClick={() => onContact()}>Оставить заявку <Arrow /></button><button className="director-link" onClick={() => onContact({ kind: 'director' })}>Написать директору <Arrow /></button></div>
  <button className="menu-toggle" ref={toggleRef} aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
 </div><nav id="main-navigation" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Основная навигация" onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); } }}><div className="container nav-inner">{primaryNavigation.map(item => <NavLink key={item.path} to={item.path}>{item.label}</NavLink>)}<div className="mobile-secondary-nav"><Link to="/about">О салоне</Link><Link to="/promotions">Акции</Link></div></div></nav></header></>;
}
export function Footer() {
 return <footer className="site-footer journal-footer"><div className="container"><div className="footer-main"><div><Brand /><p>Кухни, шкафы и мебель по индивидуальному заказу.</p></div><div className="footer-links">{navigation.filter(item => item.path !== '/').map(item => <Link key={item.path} to={item.path}>{item.label}</Link>)}</div><div className="footer-contacts"><a href={contacts.phoneHref}>{contacts.phone}</a><a href={contacts.extraPhoneHref}>{contacts.extraPhone}</a><p>{contacts.address}</p><p>{contacts.hours}</p>{contacts.emails.map(email => <a key={email} href={`mailto:${email}`}>{email}</a>)}<a href={contacts.vkUrl} target="_blank" rel="noopener noreferrer">ВКонтакте <Arrow /></a><Link to="/contacts" className="text-link">Способы связи <Arrow /></Link></div></div><details className="footer-review-status"><summary>О каталоге и материалах <span aria-hidden="true">+</span></summary><p>В каталоге представлены визуализации кухонь. Материалы, оттенки и комплектацию выбранного проекта уточняют в салоне. Изображения образцов иллюстрируют фактуры. Наличие предложений уточняйте в салоне.</p></details><nav className="footer-legal" aria-label="Правовые документы"><Link to="/privacy">Политика обработки персональных данных</Link><Link to="/consent">Согласие на обработку данных</Link></nav><div className="footer-bottom"><span>WALENZA · Мебель на заказ</span></div></div></footer>;
}
export function ScrollAndTitle() {
 const { pathname, search, hash } = useLocation();
 const previousPath = useRef<string | null>(null);
 useEffect(() => {
  const anchor = hash ? document.getElementById(hash.slice(1)) : null;
  if (anchor) { if (anchor instanceof HTMLDetailsElement) anchor.open = true; anchor.scrollIntoView(); }
  else if (previousPath.current !== pathname) window.scrollTo({ top: 0, behavior: 'instant' });
  const section = navigation.find(item => item.path !== '/' && pathname.startsWith(item.path));
  const legalTitle = pathname === '/privacy' ? 'Политика обработки персональных данных' : pathname === '/consent' ? 'Согласие на обработку персональных данных' : undefined;
  document.title = `${legalTitle || section?.label || (pathname === '/' ? 'Кухни, шкафы и мебель на заказ' : 'Страница не найдена')} — WALENZA`;
  const target = anchor || (previousPath.current !== pathname ? document.getElementById('main') : null); if (anchor) anchor.setAttribute('tabindex', '-1'); target?.focus({ preventScroll: true });
  previousPath.current = pathname;
 }, [pathname, search, hash]);
 return null;
}
const dialogCopy = {
 visit: { title: 'Записаться в салон', text: 'Чтобы согласовать дату и время встречи, позвоните в салон или напишите на электронную почту. Онлайн-запись пока недоступна.' },
 request: { title: 'Оставить заявку', text: 'Это предварительный просмотр сценария заявки. Поля ввода и отправка пока не подключены. Сейчас можно позвонить в салон или написать на электронную почту.' },
 director: { title: 'Написать директору', text: 'Это прямое обращение к Анне Ярошинской. Отдельный контакт для обращения к руководителю пока не предоставлен и требует подтверждения. Онлайн-отправка сообщения пока недоступна.' },
 max: { title: 'MAX — связь с салоном', text: 'Прямая ссылка салона в MAX пока не предоставлена. Переход в мессенджер пока недоступен.' },
 telegram: { title: 'Telegram — связь с салоном', text: 'Прямая ссылка салона в Telegram пока не предоставлена. Этот канал предназначен для связи с сотрудником; это не AI-помощник.' },
 ai: { title: 'AI-помощник в Telegram', text: 'Будущий AI-помощник будет работать в отдельном Telegram-боте. Бот и его адрес пока не подключены. Встроенного чата на сайте нет.' },
};
export function ContactDialog({ intent, onClose, onContact }: { intent: ContactIntent | null; onClose: () => void; onContact: OpenContact }) {
 const ref = useRef<HTMLDialogElement>(null), opener = useRef<HTMLElement | null>(null);
 const copy = dialogCopy[intent?.kind || 'request'];
 const isForm = intent?.kind === 'request' || intent?.kind === 'director';
 useEffect(() => {
  if (intent && !ref.current?.open) {
   opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
   document.querySelectorAll<HTMLElement>('[popover]:popover-open').forEach(element => element.hidePopover());
   ref.current?.showModal();
  } else if (!intent && ref.current?.open) { ref.current.close(); opener.current?.focus({ preventScroll: true }); }
 }, [intent]);
 useEffect(() => {
  if (!intent) return;
  const previous = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  return () => { document.body.style.overflow = previous; };
 }, [Boolean(intent)]);
 return <dialog ref={ref} className={`contact-dialog${isForm ? ' local-request-dialog' : ''}`} aria-labelledby="contact-dialog-title" aria-describedby="contact-dialog-description" onCancel={event => { event.preventDefault(); onClose(); }} onKeyDown={event => {
  if (event.key !== 'Tab') return;
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), a[href], [tabindex="0"]')].filter(item => item.getClientRects().length > 0);
  const first = items[0], last = items[items.length - 1];
  if (event.shiftKey && (document.activeElement === first || document.activeElement?.getAttribute('tabindex') === '-1')) { event.preventDefault(); last?.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
 }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}><div className="dialog-body"><button type="button" className="dialog-close" aria-label="Закрыть окно" onClick={onClose}>✕</button><h2 id="contact-dialog-title" tabIndex={-1} autoFocus>{copy.title}</h2><p id="contact-dialog-description">{isForm ? 'Интерфейс обращения. Отправка не подключена.' : copy.text}</p>
 {intent && (isForm ? <LocalRequestForm key={`${intent.kind}:${intent.context || ''}`} context={intent.context} director={intent.kind === 'director'} /> : <>{intent.kind === 'visit' && <div className="contact-methods"><a href={contacts.phoneHref}><strong>Позвонить в салон</strong><span>{contacts.phone}</span></a>{contacts.emails.map(email => <a key={email} href={`mailto:${email}`}><strong>Написать в салон</strong><span>{email}</span></a>)}</div>}<p className="muted">Никакие данные не сохраняются и не отправляются.</p><button className="button" onClick={onClose}>Понятно <Arrow /></button></>)}
 </div></dialog>;
}
