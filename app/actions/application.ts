"use server";

import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const applicationSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    role: z.string().min(2, "Role must be at least 2 characters"),
    linkedin: z.string().url().optional().or(z.literal("")),
    opinion: z.string().optional(),
    obsession: z.string().optional(),
    reference: z.string().optional(),
});

export type ApplicationFormState = {
    success: boolean;
    message: string;
    errors?: {
        name?: string[];
        role?: string[];
        linkedin?: string[];
        opinion?: string[];
        obsession?: string[];
        reference?: string[];
    };
};

export async function submitApplication(
    formData: FormData
): Promise<ApplicationFormState> {
    const rawData = {
        name: formData.get("name") as string,
        role: formData.get("role") as string,
        linkedin: formData.get("linkedin") as string,
        opinion: formData.get("opinion") as string,
        obsession: formData.get("obsession") as string,
        reference: formData.get("reference") as string,
    };

    // Validate the form data
    const validatedFields = applicationSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Please fix the errors below.",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const supabase = await createClient();

        const { error } = await supabase.from("applications").insert({
            name: validatedFields.data.name,
            role: validatedFields.data.role,
            linkedin: validatedFields.data.linkedin || null,
            opinion: validatedFields.data.opinion || null,
            obsession: validatedFields.data.obsession || null,
            reference: validatedFields.data.reference || null,
            status: "pending",
        });

        if (error) {
            console.error("Supabase error:", error);
            return {
                success: false,
                message: "Failed to submit application. Please try again.",
            };
        }

        return {
            success: true,
            message: "Application submitted successfully!",
        };
    } catch (error) {
        console.error("Server error:", error);
        return {
            success: false,
            message: "An unexpected error occurred. Please try again.",
        };
    }
}
