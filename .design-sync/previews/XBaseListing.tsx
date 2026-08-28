import { XBaseListing } from "@px-ui/core";

const jobs = [
  { id: "1", title: "Senior Data Engineer", location: "Austin, TX", rate: "$92/hr" },
  { id: "2", title: "RN — Medical Surgical", location: "Denver, CO", rate: "$68/hr" },
  { id: "3", title: "Warehouse Associate", location: "Memphis, TN", rate: "$24/hr" },
];

export const WithItems = () => (
  <div className="w-full max-w-xl">
    <XBaseListing title="Open Jobs" count={12} items={jobs}>
      {(job) => (
        <div key={job.id} className="flex items-center justify-between py-2">
          <div>
            <div className="text-ppx-sm font-medium">{job.title}</div>
            <div className="text-ppx-neutral-11 text-xs">{job.location}</div>
          </div>
          <span className="text-ppx-sm">{job.rate}</span>
        </div>
      )}
    </XBaseListing>
  </div>
);

export const Loading = () => (
  <div className="w-full max-w-xl">
    <XBaseListing title="Open Jobs" items={[]} isLoading>
      {() => null}
    </XBaseListing>
  </div>
);

export const EmptyState = () => (
  <div className="w-full max-w-xl">
    <XBaseListing
      title="Open Jobs"
      items={[]}
      emptyState={<p className="text-ppx-neutral-11 text-sm">No open jobs right now.</p>}
    >
      {() => null}
    </XBaseListing>
  </div>
);
