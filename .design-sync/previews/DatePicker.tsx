import { DatePicker } from "@px-ui/core";
import { useState } from "react";

function DatePickerBasicDemo() {
  const [selected, setSelected] = useState<Date | undefined>(undefined);

  return (
    <DatePicker
      mode="single"
      selected={selected}
      onSelect={setSelected}
      placeholder="Pick a date"
    />
  );
}

function DatePickerDisabledDemo() {
  const [selected, setSelected] = useState<Date | undefined>(undefined);

  return (
    <DatePicker
      mode="single"
      selected={selected}
      onSelect={setSelected}
      disabled={{ before: new Date() }}
      placeholder="Pick a future date"
    />
  );
}

function DatePickerFormatDemo() {
  const [selected, setSelected] = useState<Date | undefined>(undefined);

  return (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <DatePicker
        mode="single"
        selected={selected}
        onSelect={setSelected}
        format="MM/dd/yyyy"
        placeholder="MM/DD/YYYY"
      />
      <DatePicker
        mode="single"
        selected={selected}
        onSelect={setSelected}
        format="dd-MM-yyyy"
        placeholder="DD-MM-YYYY"
      />
      <DatePicker
        mode="single"
        selected={selected}
        onSelect={setSelected}
        format="PPP"
        placeholder="Long format"
      />
    </div>
  );
}

import type { DateRange } from "react-day-picker";

function DatePickerRangeDemo() {
  const [selected, setSelected] = useState<DateRange | undefined>(undefined);

  return (
    <DatePicker
      mode="range"
      selected={selected}
      onSelect={setSelected}
      placeholder="Pick a date range"
    />
  );
}

export const Basic = DatePickerBasicDemo;
export const Disabled = DatePickerDisabledDemo;
export const Format = DatePickerFormatDemo;
export const Range = DatePickerRangeDemo;
