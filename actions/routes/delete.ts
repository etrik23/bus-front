"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath, revalidateTag } from "next/cache";

// Borra la ruta con sus viajes y boletos (el API lo impide si hay boletos vigentes)
export default async function deleteRoute(routeId: string): Promise<ActionResult> {
    return safe(async () => {
        await api(`/routes/${routeId}`, { method: "DELETE" });
        revalidateTag("routes");
        revalidatePath("/dashboard/routes");
        revalidatePath("/dashboard/trips");
        revalidatePath("/dashboard/tickets");
    }, "Ruta eliminada");
}
