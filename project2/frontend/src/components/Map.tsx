type MapProps = {
  areaPadding?: number;
  height?: number;
  className?: string;
  title?: string;
  lat?: string;
  lon?: string;
};

export default function Map({
  areaPadding = 0.2, // øk for mer zoom ut, reduser for tettere
  height = 300,
  title = "Galdhøpiggen – kart",
  lat = "-",
  lon = "-",
}: MapProps) {
  const south = parseFloat(lat) - areaPadding;
  const north = parseFloat(lat) + areaPadding;
  const west = parseFloat(lon) - areaPadding * 1.6;
  const east = parseFloat(lon) + areaPadding * 1.6;

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${west},${south},${east},${north}&layer=mapnik&marker=${lat},${lon}`;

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
      Kart med markør på destinasjonen.
    </figcaption>
  </figure>
);
}
