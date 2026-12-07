"use client";

import { apiActions } from "@/tools/axios";
import { AxiosResponse } from "axios";
import { PaginatedResponse } from "./general";
import { AssetProgressEntry, Sops } from "./sops";
import { AssetType } from "./sopassets";

export interface SOPProgress {
  id: string;
  reference: string;
  sop: Sops;
  user: string;
  first_name: string;
  last_name: string;
  status: string;
  highest_page_read: number;
  highest_second_watched?: number;
  last_asset_reference?: string | null;
  last_asset_type?: AssetType | null;
  asset_progress?: Record<string, AssetProgressEntry>;
  completion_percent?: number;
  max_scroll_percent: number;
  first_opened_at: string;
  last_read_at: string;
  completed_at: string;
  badge_reference?: string | null;
  badge_code?: string | null;
  created_at: string;
  updated_at: string;
  code: string;
}

export interface UpdateSOPProgressPayload {
  asset_reference?: string;
  highest_page_read?: number;
  highest_second_watched?: number;
  completed?: boolean;
}

export const getSOPsProgresses = async (
  headers: { headers: { Authorization: string } },
  params?: { sop_reference?: string }
): Promise<SOPProgress[]> => {
  const response: AxiosResponse<PaginatedResponse<SOPProgress>> =
    await apiActions.get(`/api/v1/sopprogress/`, { ...headers, params });
  return response.data.results ?? [];
};

export const updateSOPProgressBySOP = async (
  sop_reference: string,
  payload: UpdateSOPProgressPayload,
  headers: { headers: { Authorization: string } }
): Promise<SOPProgress> => {
  const response: AxiosResponse<SOPProgress> = await apiActions.patch(
    `/api/v1/sopprogress/update-by-sop/${sop_reference}/`,
    payload,
    headers
  );
  return response.data;
};
