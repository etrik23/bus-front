"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { str } from "@/helpers/form";
import { loginWithCredentials } from "@/helpers/login";

export default async function register(formData: FormData): Promise<ActionResult<{ roles: string[] }>> {
    const userFullName = str(formData, "userFullName");
    const userEmail = str(formData, "userEmail");
    const userPassword = String(formData.get("userPassword") ?? "");

    if (userPassword !== String(formData.get("repeatPassword") ?? "")) {
        return { ok: false, message: "Las contraseñas no coinciden" };
    }

    return safe(async () => {
        await api("/auth/register/customer", {
            method: "POST",
            auth: false,
            body: { userEmail, userPassword, userFullName },
        });
        // Después de crear la cuenta se inicia sesión automáticamente
        return loginWithCredentials(userEmail, userPassword);
    }, "¡Cuenta creada! Bienvenido");
}
