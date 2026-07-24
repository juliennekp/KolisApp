import { create } from "zustand";
import { Parcel } from "../models/Parcel";
import ParcelRemoteDataSource from "../services/ParcelRemoteDataSource";
import {
  saveFollowedParcels,
  getFollowedParcels,
} from "../storage/followStorage";

interface ParcelState {
  // Données
  parcels: Parcel[];
  loading: boolean;
  error: string | null;

  // Colis suivis
  followed: string[];

  // Actions
  loadParcels: () => Promise<void>;
  loadFollowed: () => Promise<void>;
  toggleFollow: (id: string) => Promise<void>;
  isFollowed: (id: string) => boolean;
}

const remote = new ParcelRemoteDataSource();

export const useParcelStore = create<ParcelState>((set, get) => ({
  // Etat initial
  parcels: [],
  loading: false,
  error: null,
  followed: [],

  // Charger les colis
  loadParcels: async () => {
    try {
      set({
        loading: true,
        error: null,
      });

      const data = await remote.fetchColis();

      set({
        parcels: data,
        loading: false,
      });
    } catch (e) {
      console.error(e);

      set({
        loading: false,
        error: "Impossible de charger les colis.",
      });
    }
  },

  // Charger les colis suivis
  loadFollowed: async () => {
    try {
      const ids = await getFollowedParcels();

      set({
        followed: ids,
      });
    } catch (e) {
      console.error(e);
    }
  },

  // Suivre / Ne plus suivre
  toggleFollow: async (id: string) => {
    const current = get().followed;

    let updated: string[];

    if (current.includes(id)) {
      updated = current.filter((item) => item !== id);
    } else {
      updated = [...current, id];
    }

    set({
      followed: updated,
    });

    await saveFollowedParcels(updated);
  },

  // Vérifier si un colis est suivi
  isFollowed: (id: string) => {
    return get().followed.includes(id);
  },
}));