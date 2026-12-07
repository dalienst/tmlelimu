"use client";

import { apiActions, apiMultipartActions } from "@/tools/axios";
import { AxiosResponse } from "axios";
import { PaginatedResponse } from "./general";

export type AssetType = "pdf" | "video" | "audio";

export interface SOPAsset {
  id: string;
  reference: string;
  code: string;
  sop?: string;
  sop_title?: string;
  asset_type: AssetType;
  title: string;
  file: string;
  mime_type: string;
  file_size: number;
  total_pages: number;
  duration_seconds: number;
  transcript_status: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const getSOPAssets = async (
  headers: { headers: { Authorization: string } },
  params?: { sop_reference?: string; asset_type?: AssetType }
): Promise<SOPAsset[]> => {
  const response: AxiosResponse<PaginatedResponse<SOPAsset>> =
    await apiActions.get(`/api/v1/sopassets/`, { ...headers, params });
  return response.data.results ?? [];
};

export const createSOPAsset = async (
  formData: FormData,
  headers: { headers: { Authorization: string } },
  onProgress?: (percent: number) => void
): Promise<SOPAsset> => {
  const response: AxiosResponse<SOPAsset> = await apiMultipartActions.post(
    `/api/v1/sopassets/`,
    formData,
    {
      ...headers,
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(percent);
        }
      },
    }
  );
  return response.data;
};

export const updateSOPAsset = async (
  reference: string,
  formData: FormData,
  headers: { headers: { Authorization: string } },
  onProgress?: (percent: number) => void
): Promise<SOPAsset> => {
  const response: AxiosResponse<SOPAsset> = await apiMultipartActions.patch(
    `/api/v1/sopassets/${reference}/`,
    formData,
    {
      ...headers,
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(percent);
        }
      },
    }
  );
  return response.data;
};

export const deleteSOPAsset = async (
  reference: string,
  headers: { headers: { Authorization: string } }
): Promise<void> => {
  await apiActions.delete(`/api/v1/sopassets/${reference}/`, headers);
};
