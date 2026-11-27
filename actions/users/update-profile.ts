"use server";

import { api } from "@/helpers/api";
import { optional } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function updateProfile(formData: FormData): Promise<ActionResult> {
    const userPassword = String(formData.get("userPassword") ?? "") || undefined;
    if (userPassword && userPassword !== String(formData.get("repeatPassword") ?? "")) {
        return { ok: false, message: "Las contraseñas no coinciden" };
    }

    return safe(async () => {
        await api("/auth/me", {
            method: "PATCH",
            body: { userFullName: optional(formData, "userFullName"), userPassword },
        });
        revalidatePath("/mi-cuenta");
    }, "Perfil actualizado");
}
