"use server";

import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { str } from "@/helpers/form";
import { loginWithCredentials } from "@/helpers/login";

export default async function login(formData: FormData): Promise<ActionResult<{ roles: string[] }>> {
    return safe(() => loginWithCredentials(str(formData, "userEmail"), String(formData.get("userPassword") ?? "")));
}
