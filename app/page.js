import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";
import LikeButton from "./components/LikeButton";

export default function Home() {
  return (
    <main>
      <Hero
        title=" ✞​ My Favorite bible characters"
        tagline="Walking alongside these twelve role models transforms my life into a deliberate, active expedition toward God’s kingdom."
      />
      <CardGrid items={items} />
    
    </main>
  );
}