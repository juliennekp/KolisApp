import { Parcel } from "../models/Parcel";
import { ParcelRemoteDataSource } from "../services/ParcelRemoteDataSource";

export class ParcelRepository {
  private remote = new ParcelRemoteDataSource();

  async getParcels(): Promise<Parcel[]> {
    return this.remote.fetchParcels();
  }
}