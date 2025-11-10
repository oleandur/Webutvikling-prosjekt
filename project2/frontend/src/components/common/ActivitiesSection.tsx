export type ActivityItem = { key: string; label: string; imageUrl?: string };

type Props = {
  activities: ActivityItem[];
  onSelect?: (key: string) => void;
};

const placeholders: string[] = [
  "https://www.grisport.co.uk/blog/wp-content/uploads/2021/07/hiking-1024x684.jpeg",
  "https://www.mountainbikingbc.ca/site/assets/files/1996/230728silverstar-bcbp5336.1350x760p65x43.webp",
  "https://upload.wikimedia.org/wikipedia/commons/8/86/Trip_to_Skorafjell_1.jpg",
  "https://cdn.sanity.io/images/dws6q1nc/production/239c989f19dfd091a82bd131aed06b3eb37a134d-1024x683.jpg?q=75&fit=max&auto=format&w=2048",
  "https://images.unsplash.com/photo-1520975938311-1f1a7a3b1a5c?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=500&auto=format&fit=crop",
];

export default function ActivitiesSection({ activities, onSelect }: Props) {
  return (
    <div className="activities">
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
    </div>
  );
}
