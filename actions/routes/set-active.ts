"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath, revalidateTag } from "next/cache";

// Las rutas no se borran: se desactivan para conservar su historial de viajes
export default async function setRouteActive(routeId: string, active: boolean): Promise<ActionResult> {
    return safe(async () => {
        await api(`/routes/${routeId}`, { method: "PATCH", body: { routeIsActive: active } });
        revalidateTag("routes");
        revalidatePath("/dashboard/routes");
    }, active ? "Ruta activada" : "Ruta desactivada");
}
