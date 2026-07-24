import {create} from "zustand";

import {Parcel} from "../models/Parcel";

import ParcelRemoteDataSource 
from "../services/ParcelRemoteDataSource";


interface ParcelState {

 parcels:Parcel[];

 loading:boolean;

 error:string|null;


 loadParcels:()=>Promise<void>;

}



const remote =
new ParcelRemoteDataSource();



export const useParcelStore =
create<ParcelState>((set)=>({

parcels:[],

loading:false,

error:null,


loadParcels:async()=>{


try{


set({
 loading:true,
 error:null
})


const data =
await remote.fetchColis();


set({

parcels:data,

loading:false

})


}

catch(error){


set({

loading:false,

error:
"Erreur de chargement"

})


}


}


}));
