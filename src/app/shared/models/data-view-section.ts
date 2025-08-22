export interface FieldSelector {
  name: string;
  selector: string;
  greatGrandfatherValue?: string;
  grandFatherValue?: string;
  fatherValue?: string;
  icon?: string;
}

export interface DataViewSection {
  index: number;
  title: string;
  icon?: string;
  selectors: FieldSelector[];
}
