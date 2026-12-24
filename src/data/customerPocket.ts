import { buyerTopics, steps } from './content';
import { buyerContent } from './salon';
import { careGuides } from './care';
export type CustomerSectionId = 'order' | 'payment' | 'delivery' | 'warranty' | 'care';
const sectionDefinitions: { id: CustomerSectionId; label: string; sourceId: string }[] = [
 { id: 'order', label: 'Заказ', sourceId: 'order' }, { id: 'payment', label: 'Оплата', sourceId: 'payment' }, { id: 'delivery', label: 'Доставка', sourceId: 'delivery' }, { id: 'warranty', label: 'Гарантия', sourceId: 'warranty-care' }, { id: 'care', label: 'Уход', sourceId: 'care' },
];
export const customerSections = sectionDefinitions.map(section => ({ ...section, topic: buyerTopics.find(topic => topic.id === section.sourceId)!, content: buyerContent[section.sourceId] }));
export { steps, careGuides };
// Current salon conditions; supersede the earlier detailed service price list.
export const accessRates = [
 ['Замер по Москве и Московской области', '2 000–5 000 ₽ по адресу'],
 ['Замер в других регионах', 'Индивидуально'],
 ['Доставка и подъём', 'Стоимость по адресу'],
];
export const deliveryNotes = {
 access: 'Стоимость замера зависит от адреса. Доставка и подъём рассчитываются отдельно по адресу, без фиксированного тарифа на сайте.',
 assembly: 'Сборка — 10%. Состав работ и условия согласовываются при оформлении заказа.',
 installation: 'Расходные материалы для монтажа и подключения приобретаются отдельно. Газовое оборудование подключает профильный специалист; сборщики салона газовые приборы не подключают. Дополнительные работы согласовываются отдельно.',
 preparation: ['Освободите помещение от посторонних предметов. До установки мебели подготовьте электрические, сантехнические и газовые коммуникации с профильными специалистами по согласованному проекту.', 'Заранее сообщите монтажникам о скрытой проводке, трубах и особенностях стен. Согласуйте доступ в помещение и присутствие покупателя или представителя во время работ. Точки подключения техники должны быть готовы к установке.'],
};
