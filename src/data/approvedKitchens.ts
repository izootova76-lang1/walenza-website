import source from './approvedKitchens.json';

export const approvedKitchens = source;
export type ApprovedKitchen = (typeof source)[number];

