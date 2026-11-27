"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

const MAX_SIZE = 5 * 1024 * 1024; // 5 MB, igual que el API
const TYPES = ["image/jpeg", "image/png", "application/pdf"];

export default async function uploadIdentity(formData: FormData): Promise<ActionResult> {
    const file = formData.get("identityDocument");
    if (!file || typeof file === "string" || file.size === 0) {
        return { ok: false, message: "Selecciona un archivo" };
    }
    if (!TYPES.includes(file.type)) {
        return { ok: false, message: "Solo se aceptan imágenes JPG, PNG o archivos PDF" };
    }
    if (file.size > MAX_SIZE) {
        return { ok: false, message: "El archivo no debe pesar más de 5 MB" };
    }

    return safe(async () => {
        const body = new FormData();
        body.append("identityDocument", file);
        await api("/auth/identity", { method: "POST", formData: body });
        revalidatePath("/mi-cuenta");
    }, "Documento enviado. Un empleado lo revisará pronto");
}
