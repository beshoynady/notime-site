/** What only Events & Hospitality draws, handed to the template by its route: its services stage and the services' own sections. */
import "./events-hospitality.css";
import type { PageKinds } from "../frame-parts";
import { EventsServiceSections } from "./events-hospitality-details";
import { EventsServices } from "./events-hospitality-services";

/** Events & Hospitality's own kinds, for its route. */
export const kinds: PageKinds = { Services: EventsServices, Details: EventsServiceSections, oneScreen: true };
