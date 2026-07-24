import { Parcel } from "../models/Parcel";
import parcels from "../../assets/parcels.json";



export default class ParcelRemoteDataSource {

  async fetchColis(): Promise<Parcel[]> {

    // Simulation latence serveur
    const delay =
      Math.floor(Math.random() * 1200) + 300;


    await new Promise(resolve =>
      setTimeout(resolve, delay)
    );


    // Simulation erreur 20%
    if (Math.random() < 0.2) {
      throw new Error(
        "Impossible de récupérer les colis"
      );
    }


    return parcels as Parcel[];
  }

}