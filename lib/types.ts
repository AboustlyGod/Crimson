export type ViewState =
    | "home"
    | "application"
    | "directory"
    | "events"
    | "mentorship"
    | "salon"
    | "wallet"
    | "library"
    | "incubator"
    | "intelligence"
    | "manuscript"
    | "grandmaster"
    | "faq"
    | "contact"
    | "terms"
    | "privacy"
    | "manifesto";

export interface ApplicationFormData {
    name: string;
    role: string;
    linkedin: string;
    opinion: string;
    obsession: string;
    reference: string;
}

export interface Application extends ApplicationFormData {
    id: string;
    status: "pending" | "approved" | "rejected" | "under_review";
    created_at: string;
    updated_at: string;
}
