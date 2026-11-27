"use server";

import { api } from "@/helpers/api";
import { str } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function updateReport(reportId: string, formData: FormData): Promise<ActionResult> {
    return safe(async () => {
        await api(`/reports/${reportId}`, {
            method: "PATCH",
            // Texto vacío en incidentes = quitar los incidentes
            body: {
                reportSummary: str(formData, "reportSummary"),
                reportIncidents: str(formData, "reportIncidents"),
            },
        });
        revalidatePath("/dashboard/reports");
    }, "Reporte actualizado");
}
