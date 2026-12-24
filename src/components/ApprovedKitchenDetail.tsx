import { useId, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { approvedKitchens, type ApprovedKitchen } from '../data/approvedKitchens';
import { assetUrl } from '../assetUrl';
import type { OpenContact } from '../data/content';
import { Arrow } from './UI';
import KitchenTile from './KitchenTile';

export default function ApprovedKitchenDetail({ model, onContact }: { model: ApprovedKitchen; onContact: OpenContact }) {
  const [selected, setSelected] = useState(0);
  const [shadeId, setShadeId] = useState(model.shades[0].id);
  const [zoomKind, setZoomKind] = useState<'photo' | 'sample' | 'formats'>('sample');
  const [enlarged, setEnlarged] = useState(false);
  const zoom = useRef<HTMLDialogElement>(null);
  const about = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const uid = useId().replaceAll(':', '');
  const shade = model.shades.find(item => item.id === shadeId)!;
  const photo = model.photos[selected];
  const filterId = `${uid}-sample-${shadeId}`;
  // Keep the author's exact words and punctuation; only split at sentence boundaries.
  const description = model.description.flatMap(paragraph => /^Производитель:/.test(paragraph)
    ? [paragraph]
    : paragraph.split(/(?<=[.!?])\s+(?=[А-ЯЁA-Z])/u));
  const hasNcs = model.notes.some(note => note.includes('NCS')) && model.specifications.some(spec => /эмаль/i.test(spec.value));
  const colorNote = hasNcs
    ? [...model.notes.flatMap(note => note.split(/(?<=[.!?])\s+/)).filter(sentence => !/NCS|Оттенки на экране приведены/.test(sentence)), 'Цвет эмали выбирают в салоне по вееру NCS. Цвет на экране может отличаться от образца.'].join(' ')
    : [...model.notes, 'Оттенок и фактура на экране могут отличаться от настоящих образцов.'].join(' ');

  function factoryLine() {
    return <p className="approved-factory">Фабрика · <strong>Walenza mebel</strong>, Ульяновск</p>;
  }

  function showZoom(kind: typeof zoomKind, button: HTMLElement) {
    opener.current = button;
    setZoomKind(kind);
    setEnlarged(false);
    zoom.current?.showModal();
  }

  function restoreFocus() {
    setEnlarged(false);
    opener.current?.focus({ preventScroll: true });
  }

  function move(step: number) {
    setSelected(index => (index + step + model.photos.length) % model.photos.length);
  }

  function sampleImage() {
    return <span className={`approved-sample-image approved-sample-image--${model.id}`}>
      <img src={assetUrl(model.sample)} alt={model.sampleAlt}
        style={{ filter: shade.matrix ? `url(#${filterId})` : undefined }} />
      {model.id === 'ray' && <img className="approved-metal-insert" src={assetUrl(model.sample)} alt="" aria-hidden="true" />}
    </span>;
  }

  return <div className="container page-content approved-kitchens approved-kitchen-detail">
    <Link className="text-link approved-back" to="/kitchens">← Все кухни</Link>
    <article>
      <div className="approved-kitchen-spread">
       <div className="approved-kitchen-left">
        <section className="approved-gallery" aria-label={`Изображения кухни «${model.title}»`}>
          <div className="approved-gallery-stage" tabIndex={0} role="group" aria-label="Галерея. Стрелки влево и вправо переключают изображения."
            onKeyDown={event => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                move(event.key === 'ArrowRight' ? 1 : -1);
              }
            }}
            onTouchStart={event => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
            onTouchCancel={() => { touch.current = null; }}
            onTouchEnd={event => {
              if (!touch.current) return;
              const dx = event.changedTouches[0].clientX - touch.current.x;
              const dy = event.changedTouches[0].clientY - touch.current.y;
              touch.current = null;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx < 0 ? 1 : -1);
            }}>
            <figure><button type="button" className="approved-photo-open" aria-label={`Увеличить: ${photo.label}`}
              onClick={event => showZoom('photo', event.currentTarget)}><img className="approved-main-image" src={assetUrl(photo.image)} alt={photo.alt} /></button></figure>
            <button type="button" className="approved-photo-enlarge" aria-label="Увеличить изображение кухни"
              onClick={event => showZoom('photo', event.currentTarget)}>⤢</button>
          </div>
          <div className="approved-gallery-tabs" role="group" aria-label="Кадры кухни">
            {model.photos.map((item, index) => <button type="button" key={item.key} aria-pressed={selected === index}
              onClick={() => setSelected(index)}>{item.label}</button>)}
          </div>
          <p className="sr-only" aria-live="polite">{photo.label}, {selected + 1} из {model.photos.length}</p>
        </section>
      <section className="approved-specifications" aria-label="Характеристики кухни">
        <button type="button" className="approved-about-open" aria-haspopup="dialog" onClick={event => {
          opener.current = event.currentTarget;
          about.current?.showModal();
        }}>О кухне <Arrow /></button>
        <div className="approved-specification-content"><dl>{model.specifications.filter(spec => spec.label !== 'Фабрика').map(spec => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl>{factoryLine()}
          {photo.note && <p className="approved-scene-note">{photo.note}</p>}
          {['gradini', 'dune'].includes(model.id) && <p className="approved-scene-note">Профиль, ручки, камень и компоновку сверяют с образцами в салоне.</p>}
        </div>
      </section>
       </div>
       <div className="approved-kitchen-right">
        <header className="approved-model-heading"><span className="approved-model-category">Кухня</span><h1>{model.title}</h1><p>{model.subtitle}</p></header>
        <section className="approved-facade" aria-labelledby={`${uid}-facade`}>
          <h2 id={`${uid}-facade`}>Фасад и оттенки</h2>
          <button type="button" className="approved-sample-open" aria-label="Увеличить образец фасада" aria-haspopup="dialog"
            onClick={event => showZoom('sample', event.currentTarget)}>{sampleImage()}<span aria-hidden="true">⤢</span></button>
          <fieldset className="approved-shades"><legend className="sr-only">Оттенок образца</legend>
            {model.shades.map(item => <label key={item.id} style={{ '--swatch': item.swatch } as CSSProperties}>
              <input type="radio" name={`${uid}-shade`} value={item.id} checked={shadeId === item.id} onChange={() => setShadeId(item.id)} />
              <span className="approved-swatch" aria-hidden="true" /><span>{item.label}</span>
            </label>)}
          </fieldset>
          <div className="approved-kitchen-footer">
            <details><summary>Подбор цвета и платный выкрас</summary><div className="approved-paint-copy"><strong>Подбор цвета</strong><p className="approved-color-note">{colorNote}</p><strong>Платный физический образец</strong><p>{model.paint}</p></div></details>
            {model.formatsImage && <button className="text-link" type="button" onClick={event => showZoom('formats', event.currentTarget)}>Форматы фасадов <Arrow /></button>}
          </div>
        </section>
       </div>
      </div>
    </article>
    <section className="approved-related"><h2>Другие кухни</h2><div>
      {approvedKitchens.filter(item => item.id !== model.id).slice(0, 3).map(item => <KitchenTile key={item.id} model={item} />)}
    </div></section>
    <svg className="approved-filter-definitions" width="0" height="0" aria-hidden="true"><defs>
      <filter id={filterId} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values={shade.matrix || '1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0'} /></filter>
    </defs></svg>
    <dialog ref={about} className="approved-dialog approved-about-dialog" aria-labelledby={`${uid}-about-title`} onClose={restoreFocus}
      onClick={event => { if (event.target === event.currentTarget) about.current?.close(); }}>
      <header><h2 id={`${uid}-about-title`}>О кухне</h2><button type="button" aria-label="Закрыть описание" onClick={() => about.current?.close()}>×</button></header>
      <div className="approved-about-body">{description.map((paragraph, index) => <p key={index} className={/^Производитель:/.test(paragraph) ? 'approved-original-maker' : index === 0 ? 'approved-original-title' : undefined}>{/^Производитель:/.test(paragraph) || index === 0 ? <strong>{paragraph}</strong> : paragraph}</p>)}</div>
    </dialog>
    <dialog ref={zoom} className={`approved-dialog approved-zoom-dialog${enlarged ? ' is-enlarged' : ''}${zoomKind === 'photo' ? ' photo-fullscreen' : ''}`} aria-labelledby={`${uid}-zoom-title`}
      onClose={restoreFocus} onClick={event => { if (event.target === event.currentTarget) zoom.current?.close(); }}
      onKeyDown={event => {
        if (zoomKind === 'photo' && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}>
      <header><h2 id={`${uid}-zoom-title`}>{model.title} · {zoomKind === 'photo' ? photo.label : zoomKind === 'formats' ? 'Форматы фасадов' : shade.label}</h2>
        <button type="button" aria-label="Закрыть изображение" onClick={() => zoom.current?.close()}>×</button></header>
      <div className="approved-zoom-body" onClick={event => { if (zoomKind === 'photo' && event.target === event.currentTarget) zoom.current?.close(); }}
        onTouchStart={event => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={event => { const start = touch.current; touch.current = null; if (!start || zoomKind !== 'photo') return; const dx = event.changedTouches[0].clientX - start.x, dy = event.changedTouches[0].clientY - start.y; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx < 0 ? 1 : -1); }}>
        {zoomKind === 'sample' ? sampleImage() : <img src={assetUrl(zoomKind === 'photo' ? photo.image : model.formatsImage!)} alt={zoomKind === 'photo' ? photo.alt : `Форматы фасадов «${model.title}»`} />}
      </div>
      <footer>
        {zoomKind === 'photo' ? <><button type="button" aria-label="Предыдущий кадр в увеличении" onClick={() => move(-1)}>←</button><p>{photo.note || photo.alt}</p><button type="button" aria-label="Следующий кадр в увеличении" onClick={() => move(1)}>→</button></> :
          <button type="button" aria-pressed={enlarged} onClick={() => setEnlarged(value => !value)}>{enlarged ? 'Уместить' : 'Крупнее'}</button>}
      </footer>
    </dialog>
  </div>;
}
