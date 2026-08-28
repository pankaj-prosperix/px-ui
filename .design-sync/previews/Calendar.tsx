import { Calendar } from "@px-ui/core";
import { useState } from "react";

function CalendarBasicDemo() {
  const [selected, setSelected] = useState<Date | undefined>(new Date());

  return (
    <Calendar
      mode="single"
      selected={selected}
      onSelect={setSelected}
    />
  );
}

function CalendarDropdownDemo() {
  const [selected, setSelected] = useState<Date | undefined>(new Date());

  return (
    <Calendar
      mode="single"
      selected={selected}
      onSelect={setSelected}
      captionLayout="dropdown"
      fromYear={2020}
      toYear={2030}
    />
  );
}

function CalendarMultipleDemo() {
  const [selected, setSelected] = useState<Date[] | undefined>([
    new Date(),
    new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  ]);

  return (
    <Calendar
      mode="multiple"
      selected={selected}
      onSelect={setSelected}
    />
  );
}

import type { DateRange } from "react-day-picker";

function CalendarRangeDemo() {
  const [selected, setSelected] = useState<DateRange | undefined>({
    from: new Date(),
    to: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return (
    <Calendar
      mode="range"
      selected={selected}
      onSelect={setSelected}
    />
  );
}

export const Basic = CalendarBasicDemo;
export const Dropdown = CalendarDropdownDemo;
export const Multiple = CalendarMultipleDemo;
export const Range = CalendarRangeDemo;
