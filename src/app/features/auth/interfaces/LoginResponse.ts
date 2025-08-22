import { Payload } from "./PayLoad";

export interface LoginResponse {
    payload: Payload;
    token: string;
}