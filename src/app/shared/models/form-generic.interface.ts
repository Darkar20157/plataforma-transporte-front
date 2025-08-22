export interface FormGenericFieldOption {
  label: string;
  value: number | string;
}

export interface FormGenericFieldConfig {
  label: string;
  selector: string;
  type: 'input' | 'select' | 'date' | 'textarea' | 'inputmask' | 'togglebutton' | string;
  typeInput?: string | '';
  keyFilter?: string | '';
  filter?: boolean;
  mask?: string | '';
  responsive: string;
  required: boolean;
  tooltip?: string | '';
  options?: FormGenericFieldOption[] | [];
  showField?: (() => boolean) | null;
  blurEvent?: boolean;
}
