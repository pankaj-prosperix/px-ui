import { FileUploadField } from "@px-ui/core";

export const Empty = () => (
  <div className="w-full max-w-lg">
    <FileUploadField dropzoneText="Paste or drag & drop files here" buttonText="Browse for files" />
  </div>
);

export const Sizes = () => (
  <div className="flex w-full max-w-lg flex-col gap-6">
    {(["sm", "default", "lg"] as const).map((s) => (
      <div key={s} className="flex flex-col gap-1.5">
        <span className="text-ppx-neutral-11 text-xs">{s}</span>
        <FileUploadField size={s} />
      </div>
    ))}
  </div>
);

export const WithFiles = () => (
  <div className="w-full max-w-lg">
    <FileUploadField
      showFileList
      initialFiles={[
        { id: "1", name: "job-description.pdf", size: 248_000, type: "application/pdf", url: "#" },
        { id: "2", name: "rate-card.xlsx", size: 62_400, type: "application/vnd.ms-excel", url: "#" },
      ]}
    />
  </div>
);

export const Disabled = () => (
  <div className="w-full max-w-lg">
    <FileUploadField disabled />
  </div>
);
