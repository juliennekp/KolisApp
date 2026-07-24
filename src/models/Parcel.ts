export interface ParcelEvent {
  date: string;
  libelle: string;
  lieu: string;
}

export interface Parcel {
  id: string;
  destinataire: string;
  ville: string;
  statut: string;
  poids_kg?: number;
  cree_le: string;
  maj_le?: string | null;
  evenements: ParcelEvent[];
}