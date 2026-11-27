"use server";

import { api } from "@/helpers/api";
import { buildPhotoForm } from "@/helpers/photo";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

// El empleado o manager cambia su propia foto
export default async function uploadMyPhoto(formData: FormData): Promise<ActionResult> {
    const photo = buildPhotoForm(formData);
    if ("error" in photo) return { ok: false, message: photo.error };

    return safe(async () => {
        await api("/auth/staff-photo", { method: "POST", formData: photo.body });
        revalidatePath("/dashboard/profile");
        revalidatePath("/dashboard");
    }, "Foto actualizada");
}
