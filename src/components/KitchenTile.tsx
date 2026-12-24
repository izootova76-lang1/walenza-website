import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import { type ApprovedKitchen } from '../data/approvedKitchens';
import { assetUrl } from '../assetUrl';
import { LargePhoto } from './CompactSamples';

export default function KitchenTile({ model }: { model: ApprovedKitchen }) {
 const [selected, setSelected] = useState(0);
 const touch = useRef<{x:number;y:number}|null>(null), swiped = useRef(false);
 const move = (step:number) => setSelected(index => (index + step + model.photos.length) % model.photos.length);
 return <article className="approved-kitchen-tile">
  <div className="kitchen-tile-photo kitchen-tile-restored"
   onTouchStart={e => { swiped.current=false; touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}; }}
   onTouchCancel={() => { touch.current=null; }}
   onTouchEnd={e => { const start=touch.current;touch.current=null;if(!start)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){swiped.current=true;move(dx<0?1:-1);} }}>
   <Link className="kitchen-tile-photo-link" to={`/kitchens/models/${model.id}`} aria-label={`Открыть кухню «${model.title}»`} onClick={e => { if(swiped.current){e.preventDefault();swiped.current=false;} }}><img src={assetUrl(model.photos[selected].image)} alt={model.photos[selected].alt} loading="lazy" /></Link>
   <LargePhoto photos={model.photos.map(photo => ({ image: assetUrl(photo.image), alt: photo.alt, caption: photo.label }))} selected={selected} onChange={setSelected} label={`Кухня «${model.title}»`} beforeOpen={() => { const wasSwipe=swiped.current; swiped.current=false; return !wasSwipe; }} />
   <div className="kitchen-tile-hover-controls" role="group" aria-label={`Ракурсы кухни «${model.title}»`}>
    <button type="button" className="kitchen-tile-prev" aria-label={`Предыдущее фото кухни «${model.title}»`} onClick={()=>move(-1)}>‹</button>
    <button type="button" className="kitchen-tile-next" aria-label={`Следующее фото кухни «${model.title}»`} onClick={()=>move(1)}>›</button>
   </div>
   <span className="sr-only" aria-live="polite">{model.photos[selected].label}, {selected+1} из {model.photos.length}</span>
  </div>
  <div><h2><Link to={`/kitchens/models/${model.id}`} aria-label={`Кухня «${model.title}» — рассмотреть модель`}>{model.title}</Link></h2></div>
  <p>{model.subtitle}</p>
 </article>;
}
