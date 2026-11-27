"use server";

import { api } from "@/helpers/api";
import { num, str } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath, revalidateTag } from "next/cache";

export default async function updateRoute(routeId: string, formData: FormData): Promise<ActionResult> {
    return safe(async () => {
        await api(`/routes/${routeId}`, {
            method: "PATCH",
            body: {
                routeOrigin: str(formData, "routeOrigin"),
                routeDestination: str(formData, "routeDestination"),
                routeDistanceKm: num(formData, "routeDistanceKm"),
                routeDurationMinutes: num(formData, "routeDurationMinutes"),
                routeBasePrice: num(formData, "routeBasePrice"),
            },
        });
        revalidateTag("routes");
        revalidatePath("/dashboard/routes");
    }, "Ruta actualizada");
}
