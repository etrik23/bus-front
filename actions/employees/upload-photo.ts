"use server";

import { api } from "@/helpers/api";
import { buildPhotoForm } from "@/helpers/photo";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function uploadEmployeePhoto(employeeId: string, formData: FormData): Promise<ActionResult> {
    const photo = buildPhotoForm(formData);
    if ("error" in photo) return { ok: false, message: photo.error };

    return safe(async () => {
        await api(`/employees/${employeeId}/photo`, { method: "POST", formData: photo.body });
        revalidatePath("/dashboard/employees");
        revalidatePath(`/dashboard/employees/${employeeId}`);
    }, "Foto actualizada");
}
