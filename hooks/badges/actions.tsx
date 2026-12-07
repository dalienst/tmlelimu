"use client";

import { useQuery } from "@tanstack/react-query";
import useAxiosAuth from "../authentication/useAxiosAuth";
import { BadgeType, getBadges } from "@/services/badges";

export function useFetchBadges(badgeType?: BadgeType) {
  const headers = useAxiosAuth();
  return useQuery({
    queryKey: ["badges", badgeType],
    queryFn: () => getBadges(headers, badgeType ? { badge_type: badgeType } : undefined),
    enabled: !!headers,
  });
}
