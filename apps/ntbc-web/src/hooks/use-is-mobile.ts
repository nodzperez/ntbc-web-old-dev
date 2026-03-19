import { useMediaQuery } from "usehooks-ts";

export const useIsMobile = (mobileScreenSize = 768) => {
    const match = useMediaQuery(`(min-width: ${mobileScreenSize}px)`)

    return !match;
};
