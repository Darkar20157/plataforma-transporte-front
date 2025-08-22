export interface FieldConfig {
    label: string;
    selector: string;
    type: 'input' | 'date' | 'select' | 'textarea' | 'inputmask' | 'togglebutton' | 'multiselect';
    typeInput?: string;
    keyFilter: any;
    responsive: string;
    required: boolean;
    tooltip: string;
    options?: [
        {
            label: string, value: number
        }
    ],
    selectionLimit?: number,
    display?: string
    
}

export interface ListCard {
    name: string,
    document_nro: string
    value: number
}

export interface FormSection {
    title: string;
    icon: string;
    fields?: FieldConfig[];
    type?: string,
    listCards?: ListCard[]
}

export interface StepperSection {
    stepper: string;
    numberStepper: number,
    forms: FormSection[]; // es opcional porque puede que no tenga (como en el paso "Personal")
}
