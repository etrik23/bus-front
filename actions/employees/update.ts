"use server";

import { api } from "@/helpers/api";
import { optional, str } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function updateEmployee(employeeId: string, formData: FormData): Promise<ActionResult> {
    return safe(async () => {
        await api(`/employees/${employeeId}`, {
            method: "PATCH",
            body: {
                employeeName: str(formData, "employeeName"),
                employeeLastName: str(formData, "employeeLastName"),
                employeeEmail: str(formData, "employeeEmail"),
                employeePhoneNumber: str(formData, "employeePhoneNumber"),
                managerId: optional(formData, "managerId"),
                terminalId: optional(formData, "terminalId"),
            },
        });
        revalidatePath("/dashboard/employees");
        revalidatePath(`/dashboard/employees/${employeeId}`);
    }, "Datos actualizados");
}
