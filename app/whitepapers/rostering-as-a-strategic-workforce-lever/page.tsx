import ArticleSchema from "@/components/seo/ArticleSchema";
import WhitepaperContent from "./WhitepaperContent";

export default function Page() {
  return (
    <>
      <ArticleSchema
        title="Rostering as a Strategic Workforce Lever"
        description="A whitepaper on how healthcare leaders can use intelligent scheduling to address workforce challenges."
        author={{ name: "RosterLab", type: "Organization" }}
        modifiedTime="2026-06-02"
        image="https://rosterlab.com/images/whitepaper%20thumbnail.png"
        url="https://rosterlab.com/whitepapers/rostering-as-a-strategic-workforce-lever"
        inLanguage="en"
      />
      <WhitepaperContent />
    </>
  );
}
