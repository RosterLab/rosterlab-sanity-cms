import ArticleSchema from "@/components/seo/ArticleSchema";
import WhitepaperContent from "@/app/whitepapers/rostering-as-a-strategic-workforce-lever/WhitepaperContent";

export default function Page() {
  return (
    <>
      <ArticleSchema
        title="Scheduling as a Strategic Workforce Lever"
        description="A whitepaper on how healthcare leaders can use intelligent scheduling to address workforce challenges."
        author={{ name: "RosterLab", type: "Organization" }}
        modifiedTime="2026-09-12"
        image="https://rosterlab.com/images/whitepaper%20thumbnail.png"
        url="https://rosterlab.com/us/whitepapers/scheduling-as-a-strategic-workforce-lever"
        inLanguage="en-US"
      />
      <WhitepaperContent isUS />
    </>
  );
}
