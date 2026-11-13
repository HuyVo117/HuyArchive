import { createPersonalPage, createPersonalMetadata } from "@/lib/personal-page";

export const generateMetadata = createPersonalMetadata("about");
export default createPersonalPage("about");
