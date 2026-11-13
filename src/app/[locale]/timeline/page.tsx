import { createPersonalPage, createPersonalMetadata } from "@/lib/personal-page";

export const generateMetadata = createPersonalMetadata("timeline");
export default createPersonalPage("timeline");
