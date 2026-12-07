"use client";

import { useQuery } from "@tanstack/react-query";
import useAxiosAuth from "../authentication/useAxiosAuth";
import { BadgeType } from "@/services/badges";
import { getSOPBadges } from "@/services/sopbadges";

export function useFetchSOPBadges(params?: {
  user?: string;
  user_reference?: string;
  badge_type?: BadgeType;
}) {
  const headers = useAxiosAuth();
  return useQuery({
    queryKey: ["sopbadges", params],
    queryFn: () => getSOPBadges(headers, params),
    enabled: !!headers,
  });
}
