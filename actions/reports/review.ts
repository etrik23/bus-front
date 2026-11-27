"use server";

import { api } from "@/helpers/api";
import { optional } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function reviewReport(reportId: string, formData: FormData): Promise<ActionResult> {
    return safe(async () => {
        await api(`/reports/${reportId}/review`, {
            method: "PATCH",
            body: { reviewNote: optional(formData, "reviewNote") },
        });
        revalidatePath("/dashboard/reports/team");
    }, "Reporte revisado");
}
