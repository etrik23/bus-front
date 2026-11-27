"use server";

import { api } from "@/helpers/api";
import { num, optional, str } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function updateManager(managerId: string, formData: FormData): Promise<ActionResult> {
    return safe(async () => {
        await api(`/managers/${managerId}`, {
            method: "PATCH",
            body: {
                managerFullName: str(formData, "managerFullName"),
                managerEmail: str(formData, "managerEmail"),
                managerPhoneNumber: str(formData, "managerPhoneNumber"),
                managerSalary: num(formData, "managerSalary"),
                terminalId: optional(formData, "terminalId"),
            },
        });
        revalidatePath("/dashboard/managers");
        revalidatePath(`/dashboard/managers/${managerId}`);
    }, "Datos actualizados");
}
