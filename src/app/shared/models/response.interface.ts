import { Page } from "./page.interface";

export interface Response<T> {
    data: T;
    message: string;
    success: boolean;
}