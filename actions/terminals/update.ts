"use server";

import { api } from "@/helpers/api";
import { optional, str } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function updateTerminal(terminalId: string, formData: FormData): Promise<ActionResult> {
    return safe(async () => {
        await api(`/terminals/${terminalId}`, {
            method: "PATCH",
            body: {
                terminalName: str(formData, "terminalName"),
                terminalCity: str(formData, "terminalCity"),
                terminalState: str(formData, "terminalState"),
                terminalAddress: optional(formData, "terminalAddress"),
                terminalPhone: optional(formData, "terminalPhone"),
            },
        });
        revalidatePath("/dashboard/terminals");
    }, "Terminal actualizada");
}
