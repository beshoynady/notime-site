"use client";

/**
 * GSAP for the browser, with its plugins registered once. Import gsap, ScrollTrigger and useGSAP
 * from here, never from "gsap" directly, so registration always happens first.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };
