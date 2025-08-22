import { ThirdParty } from "../../interfaces/third-party.interfaces";

export interface Client {
    id: number | null;
    state: boolean;
    category_sector: string;
    third_party_client: ThirdParty
}