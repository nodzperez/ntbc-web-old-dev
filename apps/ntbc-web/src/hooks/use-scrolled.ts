import { useState } from "react";
import { useIsomorphicLayoutEffect } from "usehooks-ts";

export const useScrolled = (height: number) => {
    const [scrolled, setScrolled] = useState(false);

    useIsomorphicLayoutEffect(() => {
        const updatePosition = () => {
            setScrolled(window.scrollY >= height);
        };
        window.addEventListener("scroll", updatePosition);

        return () => { window.removeEventListener("scroll", updatePosition); }
    }, [height]);

    return scrolled
}