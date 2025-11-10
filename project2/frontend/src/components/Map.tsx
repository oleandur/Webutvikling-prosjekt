type MapProps = {
  areaPadding?: number;
  height?: number;
  className?: string;
  title?: string;
};

const GALD_LAT = 61.6361;
const GALD_LON = 8.3136;

export default function Map({
  areaPadding = 0.2, // øk for mer zoom ut, reduser for tettere
  height = 300,
  title = "Galdhøpiggen – kart",
}: MapProps) {
  const south = GALD_LAT - areaPadding;
  const north = GALD_LAT + areaPadding;
  const west = GALD_LON - areaPadding * 1.6;
  const east = GALD_LON + areaPadding * 1.6;

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${west},${south},${east},${north}&layer=mapnik&marker=${GALD_LAT},${GALD_LON}`;

  return (
  <figure
    className="fakta-panel"
    style={{
      width: "100%",
      marginLeft: "0%", 
    }}
  >
    <aside
      style={{
        width: "100%",
        height: `${height}px`,
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      <iframe
        key={`map-${areaPadding}`}
        title={title}
        src={src}
        style={{ border: 0, width: "100%", height: "100%" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </aside>
    <figcaption className="sr-only">
      Kart med markør på Galdhøpiggen.
    </figcaption>
  </figure>
);
}
