"use client";

import { useQuery } from "@tanstack/react-query";
import { repositoryService } from "@/services/repository.service";

export function useRepositories() {
  return useQuery({
    queryKey: ["repositories"],
    queryFn: repositoryService.list,

    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,

    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    refetchIntervalInBackground: false,

    refetchInterval: (query) => {
      const repositories = query.state.data;

      const isIndexing = repositories?.some((repository) =>
        repository.indexJobs?.some(
          (job) =>
            job.status === "QUEUED" ||
            job.status === "RUNNING"
        )
      );

      return isIndexing ? 10000 : false;
    }
  });
}

export function useRepository(id: string) {
  return useQuery({
    queryKey: ["repository", id],
    queryFn: () => repositoryService.get(id),

    enabled: Boolean(id),

    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,

    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    refetchIntervalInBackground: false,

    refetchInterval: (query) => {
      const repository = query.state.data;

      const isIndexing = repository?.indexJobs?.some(
        (job) =>
          job.status === "QUEUED" ||
          job.status === "RUNNING"
      );

      return isIndexing ? 10000 : false;
    }
  });
}