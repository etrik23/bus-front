"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function reviewIdentity(userId: string, status: "VERIFIED" | "REJECTED"): Promise<ActionResult> {
    return safe(async () => {
        await api(`/auth/identity/${userId}`, { method: "PATCH", body: { userIdentityStatus: status } });
        revalidatePath("/dashboard/identities");
        revalidatePath("/dashboard");
    }, status === "VERIFIED" ? "Identidad verificada" : "Identidad rechazada");
}
