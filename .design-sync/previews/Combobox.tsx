import { Avatar, Combobox, InferOption, defineLoadOptions } from "@px-ui/core";
import { useState } from "react";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "orange", label: "Orange" },
  { value: "grape", label: "Grape" },
  { value: "mango", label: "Mango" },
];

function ComboboxBasicDemo() {
  const [value, setValue] = useState<(typeof fruits)[number] | null>({
    label: "Orange",
    value: "orange",
  });

  return (
    <Combobox.Root
      items={fruits}
      value={value}
      onValueChange={setValue}
      isItemEqualToValue={(item, selected) => item.value === selected.value}
      itemToStringLabel={(item) => item.label}
    >
      <Combobox.SearchableTrigger
        placeholder="Select a fruit"
        widthVariant="enforced"
      />
      <Combobox.Content>
        <Combobox.List>
          {(fruit: (typeof fruits)[number]) => (
            <Combobox.Item key={fruit.value} value={fruit}>
              {fruit.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

interface Character {
  id: number;
  name: string;
  image: string;
  species: string;
}

interface RickAndMortyCharactersApiResponse {
  info: {
    pages: number;
  };
  results: Character[];
}

const loadRickAndMortyCharacters = defineLoadOptions({
  cacheKey: ["character-options-custom-trigger"],
  loader: async ({ search, page, signal }) => {
    const url = new URL("https://rickandmortyapi.com/api/character");
    url.searchParams.set("page", page.toString());
    search && url.searchParams.set("name", search);

    const res = await fetch(url, { signal });

    if (!res.ok) {
      if (res.status === 404) {
        return { data: { options: [], hasMore: false }, error: null };
      }
      return {
        data: { options: [], hasMore: false },
        error: "Cannot able to fetch characters",
      };
    }

    const data = (await res.json()) as RickAndMortyCharactersApiResponse;

    return {
      data: {
        options: data.results,
        hasMore: page < data.info.pages,
      },
      error: null,
    };
  },
});

function ComboboxInfiniteCustomTriggerDemo() {
  const [value, setValue] = useState<InferOption<
    typeof loadRickAndMortyCharacters
  > | null>(null);

  return (
    <Combobox.Root
      loadOptions={loadRickAndMortyCharacters}
      value={value}
      onValueChange={setValue}
      isItemEqualToValue={(item, selected) => item.id === selected.id}
    >
      <Combobox.Trigger>
        <Combobox.Value>
          {(
            character:
              | InferOption<typeof loadRickAndMortyCharacters>
              | undefined,
          ) =>
            character ? (
              <div className="flex items-center gap-2">
                <Avatar
                  imgSrc={character.image}
                  name={character.name}
                  size="30px"
                  variant="rounded"
                />
                <span>{character.name}</span>
              </div>
            ) : (
              "Select a character"
            )
          }
        </Combobox.Value>
      </Combobox.Trigger>
      <Combobox.Content>
        <Combobox.Search placeholder="Search characters..." />
        <Combobox.List>
          {(character: InferOption<typeof loadRickAndMortyCharacters>) => (
            <Combobox.Item
              key={character.id}
              value={character}
              className="flex items-center gap-3"
            >
              <Avatar
                imgSrc={character.image}
                name={character.name}
                size="40px"
                variant="rounded"
              />
              <div className="flex flex-col">
                <span className="font-medium">{character.name}</span>
                <span className="text-ppx-muted-foreground text-xs">
                  {character.species}
                </span>
              </div>
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

interface Character {
  id: number;
  name: string;
  image: string;
  gender: string;
  species: string;
}

interface RickAndMortyCharactersApiResponse {
  info: {
    count: number;
    pages: number;
  };
  results: Character[];
}

const loadRickAndMortyCharacters_2 = defineLoadOptions({
  cacheKey: ["character-options"],
  loader: async ({ search, page, signal }) => {
    await new Promise((res) => setTimeout(res, 300));
    const url = new URL("https://rickandmortyapi.com/api/character");
    url.searchParams.set("page", page.toString());
    search && url.searchParams.set("name", search);

    const res = await fetch(url, {
      signal,
    });

    if (!res.ok) {
      if (res.status === 404) {
        return { data: { options: [], hasMore: false }, error: null };
      }
      return {
        data: { options: [], hasMore: false },
        error: "Cannot able to fetch characters",
      };
    }

    const data = (await res.json()) as RickAndMortyCharactersApiResponse;

    return {
      data: {
        options: data.results,
        hasMore: page < data.info.pages,
      },
      error: null,
    };
  },
});

function ComboboxInfiniteListDemo() {
  const [value, setValue] = useState<InferOption<
    typeof loadRickAndMortyCharacters_2
  > | null>({
    id: 61,
    name: "Campaign Manager Morty",
    species: "Human",
    gender: "Male",
    image: "https://rickandmortyapi.com/api/character/avatar/61.jpeg",
  });

  return (
    <Combobox.Root
      loadOptions={loadRickAndMortyCharacters_2}
      value={value}
      onValueChange={setValue}
      isItemEqualToValue={(item, selected) => item.id === selected.id}
      itemToStringLabel={(item) => item.name}
    >
      <Combobox.SearchableTrigger
        placeholder="Select an character"
        widthVariant="enforced"
      />
      <Combobox.Content>
        <Combobox.List>
          {(character: InferOption<typeof loadRickAndMortyCharacters_2>) => (
            <Combobox.Item key={character.id} value={character}>
              {character.name}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

interface Character {
  id: number;
  name: string;
  image: string;
  species: string;
}

interface RickAndMortyCharactersApiResponse {
  info: {
    pages: number;
  };
  results: Character[];
}

const loadRickAndMortyCharacters_3 = defineLoadOptions({
  cacheKey: ["character-options-multiple"],
  loader: async ({ search, page, signal }) => {
    const url = new URL("https://rickandmortyapi.com/api/character");
    url.searchParams.set("page", page.toString());
    search && url.searchParams.set("name", search);

    const res = await fetch(url, { signal });

    if (!res.ok) {
      if (res.status === 404) {
        return { data: { options: [], hasMore: false }, error: null };
      }
      return {
        data: { options: [], hasMore: false },
        error: "Cannot able to fetch characters",
      };
    }

    const data = (await res.json()) as RickAndMortyCharactersApiResponse;

    return {
      data: {
        options: data.results,
        hasMore: page < data.info.pages,
      },
      error: null,
    };
  },
});

function ComboboxInfiniteMultipleDemo() {
  const [value, setValue] = useState<
    InferOption<typeof loadRickAndMortyCharacters_3>[]
  >([]);

  return (
    <Combobox.Root
      loadOptions={loadRickAndMortyCharacters_3}
      multiple
      value={value}
      onValueChange={setValue}
      isItemEqualToValue={(item, selected) => item.id === selected.id}
    >
      <Combobox.ChipsTrigger placeholder="Select characters">
        {(character: InferOption<typeof loadRickAndMortyCharacters_3>) => (
          <Combobox.Chip key={character.id}>
            <Avatar
              imgSrc={character.image}
              name={character.name}
              size="24px"
              variant="rounded"
            />
            {character.name}
          </Combobox.Chip>
        )}
      </Combobox.ChipsTrigger>
      <Combobox.Content>
        <Combobox.List>
          {(character: InferOption<typeof loadRickAndMortyCharacters_3>) => (
            <Combobox.MultiItem key={character.id} value={character}>
              <Avatar
                imgSrc={character.image}
                name={character.name}
                size="30px"
                variant="rounded"
              />
              <div className="flex flex-col">
                <span className="font-medium">{character.name}</span>
                <span className="text-ppx-muted-foreground text-xs">
                  {character.species}
                </span>
              </div>
            </Combobox.MultiItem>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

interface Language {
  value: string;
  label: string;
}

const languages: Language[] = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "csharp", label: "C#" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
];

function ComboboxMultipleDemo() {
  const [value, setValue] = useState<Language[]>([]);

  return (
    <Combobox.Root
      items={languages}
      multiple
      value={value}
      onValueChange={setValue}
      isItemEqualToValue={(item, selected) => item.value === selected.value}
      itemToStringLabel={(item) => item.label}
    >
      <Combobox.ChipsTrigger placeholder="Select languages">
        {(item: Language) => (
          <Combobox.Chip key={item.value}>{item.label}</Combobox.Chip>
        )}
      </Combobox.ChipsTrigger>
      <Combobox.Content>
        <Combobox.List>
          {(language: Language) => (
            <Combobox.MultiItem key={language.value} value={language}>
              {language.label}
            </Combobox.MultiItem>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

interface Country {
  value: string;
  label: string;
}

const countries: Country[] = [
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
  { value: "au", label: "Australia" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "jp", label: "Japan" },
  { value: "cn", label: "China" },
];

function ComboboxSearchableDemo() {
  const [value, setValue] = useState<Country | null>(null);

  return (
    <Combobox.Root
      items={countries}
      value={value}
      onValueChange={setValue}
      isItemEqualToValue={(item, selected) => item.value === selected.value}
      itemToStringLabel={(item) => item.label}
    >
      <Combobox.SearchableTrigger
        placeholder="Select a country"
        widthVariant="enforced"
      />
      <Combobox.Content>
        <Combobox.List>
          {(country: Country) => (
            <Combobox.Item key={country.value} value={country}>
              {country.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

interface User {
  value: string;
  label: string;
}

const users: User[] = [
  { value: "1", label: "John Doe" },
  { value: "2", label: "Jane Smith" },
  { value: "3", label: "Bob Johnson" },
  { value: "4", label: "Alice Williams" },
  { value: "5", label: "Charlie Brown" },
];

function ComboboxWithSearchDemo() {
  const [value, setValue] = useState<User | null>(null);

  return (
    <Combobox.Root
      items={users}
      value={value}
      onValueChange={setValue}
      isItemEqualToValue={(item, selected) => item.value === selected.value}
      itemToStringLabel={(item) => item.label}
    >
      <Combobox.Trigger>
        <Combobox.Value placeholder="Select a user" />
      </Combobox.Trigger>
      <Combobox.Content>
        <Combobox.Search placeholder="Search users..." />
        <Combobox.List>
          {(user: User) => (
            <Combobox.Item key={user.value} value={user}>
              {user.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

export const Basic = ComboboxBasicDemo;
export const InfiniteCustomTrigger = ComboboxInfiniteCustomTriggerDemo;
export const InfiniteList = ComboboxInfiniteListDemo;
export const InfiniteMultiple = ComboboxInfiniteMultipleDemo;
export const Multiple = ComboboxMultipleDemo;
export const Searchable = ComboboxSearchableDemo;
export const WithSearch = ComboboxWithSearchDemo;
