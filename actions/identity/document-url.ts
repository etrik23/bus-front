"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";

// URL temporal (5 min) para ver el documento privado en S3
export default async function getIdentityDocumentUrl(userId: string): Promise<ActionResult<{ url: string }>> {
    return safe(() => api<{ url: string }>(`/auth/identity/${userId}/document`));
}
