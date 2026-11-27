"use server";

import { api } from "@/helpers/api";
import { optional, str } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function createReport(formData: FormData): Promise<ActionResult> {
    return safe(async () => {
        await api("/reports", {
            method: "POST",
            body: {
                reportSummary: str(formData, "reportSummary"),
                reportIncidents: optional(formData, "reportIncidents"),
            },
        });
        revalidatePath("/dashboard/reports");
    }, "Reporte enviado");
}
