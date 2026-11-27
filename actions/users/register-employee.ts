"use server";

import { api } from "@/helpers/api";
import { str } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

// Crea la cuenta para que el empleado pueda iniciar sesión
export default async function registerEmployee(employeeId: string, formData: FormData): Promise<ActionResult> {
    return safe(async () => {
        await api(`/auth/register/employee/${employeeId}`, {
            method: "POST",
            body: {
                userEmail: str(formData, "userEmail"),
                userPassword: String(formData.get("userPassword") ?? ""),
                userFullName: str(formData, "userFullName"),
            },
        });
        revalidatePath(`/dashboard/employees/${employeeId}`);
    }, "Cuenta creada");
}
