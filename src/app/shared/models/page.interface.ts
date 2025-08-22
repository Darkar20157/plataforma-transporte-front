export interface Page<T> {
    content: T[];
    empty: boolean;
    first: true;
    last: false;
    number: number;
    number_of_elements: number;
    pageable: any;
    size: 5;
    sort: any;
    total_elements: number;
    total_pages: number;
}