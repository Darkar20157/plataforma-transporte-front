import { User } from "../../system-management/interfaces/user.interface";
import { Administrative } from "../administrative/interfaces/administrative.interface";
import { Client } from "../client/interfaces/client.interface";
import { Driver } from "../driver/interfaces/driver.interfaces";
import { Owner } from "../owner/interfaces/owner.interface";
import { Provider } from "../provider/interfaces/provider.interface";
import { ThirdPartyDocument } from "./third-party-document.interfaces";

export interface ThirdParty {
    id: number;
    state: boolean
    type_document: string;
    document_nro: string;
    verification_digit: number;
    first_name: string;
    second_name: string;
    last_name: string;
    second_last_name: string;
    business_name: string;
    address: string;
    phone: string;
    email: string;
    client: Client;
    provider: Provider;
    administrative: Administrative;
    owner: Owner;
    driver: Driver;
    user: User;
    third_party_document: ThirdPartyDocument[]
}