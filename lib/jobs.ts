export type JobCountry = {
  name: string;
};

export type Job = {
  id: number;
  title: string;
  sector: string;
  countries: JobCountry[];
  type: string;
  experience: string;
  shortDesc: string;
  fullDesc: string;
  numberOfOpenings?: number;
};

export type JobsApiResponse = {
  success: boolean;
  total: number;
  jobs: Job[];
};

export async function fetchJobs(): Promise<Job[]> {
  const res = await fetch("/api/jobs", { cache: "no-store" });
  const data: JobsApiResponse = await res.json();

  if (!res.ok || !data.success || !Array.isArray(data.jobs)) {
    throw new Error("Failed to load jobs");
  }

  return data.jobs;
}
