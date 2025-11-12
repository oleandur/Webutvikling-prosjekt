import { useMediaQuery } from "./useMediaQuery";

export function useResponsivePageSize() {
  const isDesktop = useMediaQuery("(min-width: 1200px)");
  const isTablet = useMediaQuery("(min-width: 768px)");
  const pageSize = isDesktop ? 20 : isTablet ? 15 : 10;
  return pageSize;
}
