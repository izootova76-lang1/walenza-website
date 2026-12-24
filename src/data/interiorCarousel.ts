// Local review only. Order, rights and factory construction await salon approval.
// Reorder objects, not filenames; keep both IRIS views adjacent.
export const interiorSlides = [
 { id: '04', title: 'NARA', width: 1536, height: 1024, alt: 'Светлая кухня с золотистыми светильниками и подсветкой камня' },
 { id: '01', title: 'Градини', width: 1536, height: 1024, alt: 'Серо-голубая кухня с островом и латунной вытяжкой' },
 { id: '02', title: 'Gina Legno', width: 1536, height: 1024, alt: 'Дубовые фасады и остров с камином' },
 { id: '03', title: 'GRATS', width: 1536, height: 1024, alt: 'Светлая кухня с витринами и рифлёной опорой полуострова' },
 { id: '05', title: 'Порте', width: 1536, height: 1024, alt: 'Белая кухня с деревянным фартуком и бордовыми креслами' },
 { id: '06', title: 'IRIS · общий вид', width: 1536, height: 1024, alt: 'Кухня-гостиная с островом и двумя барными стульями' },
 { id: '07', title: 'IRIS · остров', width: 1536, height: 1024, alt: 'Остров с мойкой и открытыми ящиками' },
] as const;
export type InteriorSlide = typeof interiorSlides[number];
