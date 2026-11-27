"use server";

import { api } from "@/helpers/api";
import { buildPhotoForm } from "@/helpers/photo";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function uploadManagerPhoto(managerId: string, formData: FormData): Promise<ActionResult> {
    const photo = buildPhotoForm(formData);
    if ("error" in photo) return { ok: false, message: photo.error };

    return safe(async () => {
        await api(`/managers/${managerId}/photo`, { method: "POST", formData: photo.body });
        revalidatePath("/dashboard/managers");
        revalidatePath(`/dashboard/managers/${managerId}`);
    }, "Foto actualizada");
}
