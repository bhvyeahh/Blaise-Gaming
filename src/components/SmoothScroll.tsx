"use client";

import type {ReactNode} from "react";

/** Native scrolling: do not intercept wheel or touch events. */
export default function SmoothScroll({children}:{children:ReactNode}) { return <>{children}</>; }
