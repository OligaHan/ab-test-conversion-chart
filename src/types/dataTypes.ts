type VariationType = {
    id?: number;
    name: string;
}

type RawDayRowType = {
    date: string;
    visits: {
        [key: string]: number;
    };
    conversions: {
        [key: string]: number;
    };
}

type DateType = {
    variations: VariationType[];
    data: RawDayRowType[];
}

type ChartPointType = {
    date: string;
    [key: string]: number | string;
}

type VariationSelectorProps = {
  allVariationNames: string[];
  selectedNames: string[];
  onToggle: (name: string) => void;
};


export type { VariationType, RawDayRowType, DateType, ChartPointType, VariationSelectorProps}