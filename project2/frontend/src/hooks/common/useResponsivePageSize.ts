import { useMediaQuery } from "./useMediaQuery";

export function useResponsivePageSize() {
  const isDesktop = useMediaQuery("(min-width: 936px)");
  const isTablet = useMediaQuery("(min-width: 768px)");
  const pageSize = isDesktop ? 21 : isTablet ? 14 : 10;
  return pageSize;
}
