export const TREATMENT_TYPES = [
 { id:'drops', label:'Eye drops', icon:'water-outline' },{ id:'gel', label:'Night gel', icon:'moon-outline' },{ id:'warm_compress', label:'Warm compress', icon:'thermometer-outline' },{ id:'lid_wipes', label:'Lid wipes', icon:'sparkles-outline' },{ id:'sleep_mask', label:'Sleep mask', icon:'eye-outline' },{ id:'other', label:'Other', icon:'medical-outline' }
] as const;
export type TreatmentTypeId = typeof TREATMENT_TYPES[number]['id'];
export const defaultTimes = ['08:00','12:00','18:00','22:00'];
