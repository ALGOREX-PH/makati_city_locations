export interface MakatiBarangay {
  Barangay: string;
  population: string;
  zip_code: number;
  Area: number;
  Population_Density: number;
  Annual_Population_Change: number;
}

export interface MakatiStreet {
  makati_city_street_names: string;
}

export declare const Makati_City_Barangays: MakatiBarangay[];
export declare const Makati_City_streets: MakatiStreet[];
