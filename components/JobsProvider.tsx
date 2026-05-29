"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { fetchJobs, type Job } from "@/lib/jobs";

type JobsContextValue = {
  jobs: Job[];
  loading: boolean;
  error: string | null;
  isReady: boolean;
  loadJobs: (force?: boolean) => Promise<void>;
};

const JobsContext = createContext<JobsContextValue | null>(null);

export function JobsProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  const inflightRef = useRef<Promise<void> | null>(null);
  const isReadyRef = useRef(false);

  const loadJobs = useCallback(async (force = false) => {
    if (!force && isReadyRef.current) return;
    if (inflightRef.current) return inflightRef.current;

    const promise = (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchJobs();
        setJobs(data);
        isReadyRef.current = true;
        setIsReady(true);
      } catch {
        setError("Unable to load job openings. Please try again later.");
        setJobs([]);
        isReadyRef.current = false;
        setIsReady(false);
      } finally {
        setLoading(false);
        inflightRef.current = null;
      }
    })();

    inflightRef.current = promise;
    return promise;
  }, []);

  // Prefetch jobs on every page as soon as the app loads (contact, work-abroad, jobs, etc.)
  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const value = useMemo(
    () => ({ jobs, loading, error, isReady, loadJobs }),
    [jobs, loading, error, isReady, loadJobs]
  );

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>;
}

export function useJobs() {
  const ctx = useContext(JobsContext);
  if (!ctx) {
    throw new Error("useJobs must be used within JobsProvider");
  }
  return ctx;
}
