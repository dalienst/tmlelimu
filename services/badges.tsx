"use client";

import { apiActions } from "@/tools/axios";
import { AxiosResponse } from "axios";
import { PaginatedResponse } from "./general";

export type BadgeType = "sop_completion" | "custom";

export interface BadgeItem {
  id: string;
  reference: string;
  code: string;
  name: string;
  description: string;
  badge_type: BadgeType;
  icon: string;
  color: string;
  is_active: boolean;
  created_by: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateBadgePayload {
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  is_active?: boolean;
}

export const getBadges = async (
  headers: { headers: { Authorization: string } },
  params?: { badge_type?: BadgeType }
): Promise<BadgeItem[]> => {
  const response: AxiosResponse<PaginatedResponse<BadgeItem>> =
    await apiActions.get(`/api/v1/badges/`, { ...headers, params });
  return response.data.results ?? [];
};

export const createBadge = async (
  payload: CreateBadgePayload,
  headers: { headers: { Authorization: string } }
): Promise<BadgeItem> => {
  const response: AxiosResponse<BadgeItem> = await apiActions.post(
    `/api/v1/badges/`,
    payload,
    headers
  );
  return response.data;
};

export const updateBadge = async (
  reference: string,
  payload: Partial<CreateBadgePayload>,
  headers: { headers: { Authorization: string } }
): Promise<BadgeItem> => {
  const response: AxiosResponse<BadgeItem> = await apiActions.patch(
    `/api/v1/badges/${reference}/`,
    payload,
    headers
  );
  return response.data;
};

export const deleteBadge = async (
  reference: string,
  headers: { headers: { Authorization: string } }
): Promise<void> => {
  await apiActions.delete(`/api/v1/badges/${reference}/`, headers);
};
