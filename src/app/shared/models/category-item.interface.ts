export interface CategoryItem {
    icon: string;
    color: string;
    label: string;
    value: string;
    fields?: CategoryFields[];
    required?: boolean;
}

export interface CategoryFields {
    label: string;
    type: 'input' | 'date';
    selector: string;
    responsive: string;
    required: boolean;
    tooltip: string;
    view?: 'month' | 'day';
    options?: { label: string; value: string }[];
}