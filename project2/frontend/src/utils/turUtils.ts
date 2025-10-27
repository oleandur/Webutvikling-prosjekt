export function mapVanske(
  v?: string
): "lett" | "middels" | "vanskelig" {
  switch (v) {
    case "LETT":
      return "lett";
    case "MODERAT":
      return "middels";
    case "VANSKELIG":
      return "vanskelig";
    default:
      return "middels";
  }
}
