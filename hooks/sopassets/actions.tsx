"use client";

import { useQuery } from "@tanstack/react-query";
import useAxiosAuth from "../authentication/useAxiosAuth";
import { AssetType, getSOPAssets } from "@/services/sopassets";

export function useFetchSOPAssets(
  sopReference?: string,
  assetType?: AssetType
) {
  const headers = useAxiosAuth();
  return useQuery({
    queryKey: ["sopassets", sopReference, assetType],
    queryFn: () =>
      getSOPAssets(headers, {
        sop_reference: sopReference,
        asset_type: assetType,
      }),
    enabled: !!headers && !!sopReference,
  });
}
