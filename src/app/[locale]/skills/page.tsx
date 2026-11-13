import { createPersonalPage, createPersonalMetadata } from "@/lib/personal-page";

export const generateMetadata = createPersonalMetadata("skills");
export default createPersonalPage("skills");
