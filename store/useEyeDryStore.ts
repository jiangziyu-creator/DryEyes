import { create } from 'zustand'; import { Treatment } from '@/types/treatment'; import { TreatmentLog } from '@/types/log'; import { SymptomLog } from '@/types/symptoms';
type S={ treatments:Treatment[]; logs:TreatmentLog[]; symptoms:SymptomLog[]; setTreatments:(v:Treatment[])=>void; setLogs:(v:TreatmentLog[])=>void; setSymptoms:(v:SymptomLog[])=>void; };
export const useEyeDryStore=create<S>(set=>({treatments:[],logs:[],symptoms:[],setTreatments:treatments=>set({treatments}),setLogs:logs=>set({logs}),setSymptoms:symptoms=>set({symptoms})}));
