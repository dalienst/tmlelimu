"use client";

import { apiActions } from "@/tools/axios";
import { AxiosResponse } from "axios";
import { PaginatedResponse } from "./general";
import { BadgeItem, BadgeType } from "./badges";
import { StaffMinified } from "./accounts";

export interface SOPSummary {
  id: string;
  reference: string;
  code: string;
  title: string;
  description: string;
}

export interface SOPBadge {
  id: string;
  reference: string;
  code: string;
  badge: BadgeItem;
  user: StaffMinified;
  sop: SOPSummary | null;
  awarded_by: string | null;
  reason: string;
  awarded_at: string;
  created_at: string;
  updated_at: string;
}

export interface AwardSOPBadgePayload {
  badge_reference: string;
  user_reference: string;
  sop_reference?: string | null;
  reason?: string;
}

export const getSOPBadges = async (
  headers: { headers: { Authorization: string } },
  params?: { user?: string; user_reference?: string; badge_type?: BadgeType }
): Promise<SOPBadge[]> => {
  const response: AxiosResponse<PaginatedResponse<SOPBadge>> =
    await apiActions.get(`/api/v1/sopbadges/`, { ...headers, params });
  return response.data.results ?? [];
};

export const awardSOPBadge = async (
  payload: AwardSOPBadgePayload,
  headers: { headers: { Authorization: string } }
): Promise<SOPBadge> => {
  const response: AxiosResponse<SOPBadge> = await apiActions.post(
    `/api/v1/sopbadges/`,
    payload,
    headers
  );
  return response.data;
};

export const revokeSOPBadge = async (
  reference: string,
  headers: { headers: { Authorization: string } }
): Promise<void> => {
  await apiActions.delete(`/api/v1/sopbadges/${reference}/`, headers);
};
