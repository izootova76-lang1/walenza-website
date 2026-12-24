import { Navigate, useParams } from 'react-router-dom';
import { approvedKitchens } from '../data/approvedKitchens';
import type { OpenContact } from '../data/content';
import KitchenTile from '../components/KitchenTile';
import CatalogCTA from '../components/CatalogCTA';
import ApprovedKitchenDetail from '../components/ApprovedKitchenDetail';
import '../approved-kitchens.css';

export function Kitchens({ onContact }: { onContact: OpenContact }) {
  return <div className="container page-content approved-kitchens">
    <header className="kitchen-editorial-heading"><h1>Кухни</h1></header>
    <div className="approved-kitchen-grid">
      {approvedKitchens.map(model => <KitchenTile key={model.id} model={model} />)}
    </div>
    <p className="approved-catalog-note">В каталоге представлены визуализации кухонь. Материалы, оттенки и комплектацию выбранного проекта уточняют в салоне.</p>
    <CatalogCTA onContact={onContact} context="Каталог кухонь" />
  </div>;
}

export function ModelDetail({ onContact }: { onContact: OpenContact }) {
  const { id } = useParams();
  const model = approvedKitchens.find(item => item.id === id);
  // Keep the existing Риф URL. Retired model links return to the current catalog.
  if (!model) return <Navigate to={id === 'reef' ? '/kitchens/models/rif' : '/kitchens'} replace />;
  return <ApprovedKitchenDetail key={model.id} model={model} onContact={onContact} />;
}
