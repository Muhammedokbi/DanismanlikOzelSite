import type { Metadata } from "next";
import { getAchievements } from "@/lib/data";
import { AchievementWall } from "@/components/AchievementWall";

export const metadata: Metadata = {
  title: "Başarı Duvarı",
  description: "Mentörlük yaptığım öğrencilerin TÜBİTAK, TEKNOFEST ve diğer yarışmalardaki başarıları.",
};

export default async function Page() {
  const items = await getAchievements();
  return (
    <>
      <header className="page-head">
        <h1 className="h-page">Başarı Duvarı</h1>
        <p className="lede">Öğrencilerimin emeği, birlikte kutladığımız anlar.</p>
      </header>
      {items.length ? <AchievementWall items={items} /> : <p className="wrap empty">Yakında burada.</p>}
    </>
  );
}
