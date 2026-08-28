import { CurrencySelectField, Field } from "@px-ui/core";
import { useState } from "react";

const currencies: Currency[] = [
  { id: "1", abbr: "USD", name: "United States dollar", value: "USD" },
  { id: "2", abbr: "CAD", name: "Canadian dollar", value: "CAD" },
  { id: "3", abbr: "EUR", name: "Euro", value: "EUR" },
  { id: "4", abbr: "GBP", name: "British Pound", value: "GBP" },
  { id: "5", abbr: "INR", name: "Indian Rupee", value: "INR" },
  { id: "6", abbr: "AUD", name: "Australian Dollar", value: "AUD" },
  { id: "7", abbr: "NZD", name: "New Zealand Dollar", value: "NZD" },
  { id: "8", abbr: "BGN", name: "Bulgarian Lev", value: "BGN" },
  { id: "9", abbr: "CZK", name: "Czech Koruna", value: "CZK" },
  { id: "10", abbr: "JPY", name: "Japanese Yen", value: "JPY" },
  { id: "11", abbr: "CHF", name: "Swiss Franc", value: "CHF" },
  { id: "12", abbr: "CNY", name: "Chinese Yuan", value: "CNY" },
  { id: "13", abbr: "AED", name: "United Arab Emirates Dirham", value: "AED" },
];

function CurrencySelectFieldBasicDemo() {
  const [value, setValue] = useState<Currency | null>(null);

  return (
    <div className="w-full max-w-xs">
      <CurrencySelectField
        currencies={currencies}
        value={value}
        onValueChange={setValue}
        placeholder="Select currency"
      />
    </div>
  );
}

const currencies_1: Currency[] = [
  { id: "1", abbr: "USD", name: "United States dollar", value: "USD" },
  { id: "2", abbr: "CAD", name: "Canadian dollar", value: "CAD" },
  { id: "3", abbr: "EUR", name: "Euro", value: "EUR" },
  { id: "4", abbr: "GBP", name: "British Pound", value: "GBP" },
  { id: "5", abbr: "INR", name: "Indian Rupee", value: "INR" },
  { id: "6", abbr: "AUD", name: "Australian Dollar", value: "AUD" },
];

function CurrencySelectFieldWithFieldDemo() {
  const [value, setValue] = useState<Currency | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (currency: Currency | null) => {
    setValue(currency);
    setError(null);
  };

  const handleBlur = () => {
    if (!value) {
      setError("Currency is required");
    }
  };

  return (
    <div className="w-full max-w-xs">
      <Field.Root data-invalid={!!error}>
        <Field.Label>
          Currency <span className="text-ppx-red-5">*</span>
        </Field.Label>
        <Field.Content>
          <CurrencySelectField
            currencies_1={currencies_1}
            value={value}
            onValueChange={handleChange}
            placeholder="Select currency"
            invalid={!!error}
          />
          {error && <Field.Error>{error}</Field.Error>}
        </Field.Content>
      </Field.Root>
    </div>
  );
}

export const Basic = CurrencySelectFieldBasicDemo;
export const WithField = CurrencySelectFieldWithFieldDemo;
