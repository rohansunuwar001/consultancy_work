import TitleDesc from "@/components/common/TitleDesc";
import Feature from "./Feature";
import FeaturePost from "./FeaturePost";

function TopSection() {
  return (
    <div className="space-y-4 p-2 sm:p-10">
      <FeaturePost />
      <Feature />
    </div>
  );
}

export default TopSection;
