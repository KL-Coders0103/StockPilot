// frontend/src/features/units/types.ts
export interface Unit {
  id: string;
  name: string;
  abbreviation: string;
  status: 'ACTIVE' | 'INACTIVE';
}