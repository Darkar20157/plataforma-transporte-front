import { ThirdParty } from "../../interfaces/third-party.interfaces";

export interface Administrative {
    id: number | null;
    state: boolean;
    type_administrative: string;
    third_party_administrative: ThirdParty
}