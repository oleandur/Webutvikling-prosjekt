export type ActivityItem = { key: string; label: string; imageUrl?: string };

type Props = {
  activities: ActivityItem[];
  onSelect?: (key: string) => void;
};

const placeholders: string[] = [
  "https://www.grisport.co.uk/blog/wp-content/uploads/2021/07/hiking-1024x684.jpeg",
  "https://www.mountainbikingbc.ca/site/assets/files/1991/240816-oneill-00524-_or33527-enhanced-nr-2_reduced-1.800x580p42x53.webp",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Trip_to_Skorafjell_1.jpg/330px-Trip_to_Skorafjell_1.webp",
  "https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,h_740,q_65,w_1100/v1/clients/sognefjord/Austdalsbreen_Foto_Falkeblikk_9343ffe8-3079-4c2d-b559-7ba694e4afec.webp",
];

export default function ActivitiesSection({ activities, onSelect }: Props) {
  return (
    <section className="activities">
      {activities.map((a, i) => (
        <button
          key={a.key}
          className="activity"
          type="button"
          onClick={() => onSelect?.(a.key)}
        >
          <img
            src={a.imageUrl ?? placeholders[i % placeholders.length]}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <span>{a.label}</span>
        </button>
      ))}
    </section>
  );
}
