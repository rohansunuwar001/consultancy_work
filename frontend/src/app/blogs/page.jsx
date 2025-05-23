import dynamic from "next/dynamic";
import Loading from "../loading";

const MoreArticles = dynamic(() => import("./_components/MoreArticles"), {
  loading: () => <Loading />,
});
const TopSection = dynamic(() => import("./_components/TopSection"), {
  loading: () => <Loading />,
});

function Page() {
  return (
    <div>
      <TopSection />
      <MoreArticles />
    </div>
  );
}

export default Page;
