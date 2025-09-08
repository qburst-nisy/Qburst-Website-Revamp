import { ContentAlignment } from "@/components";
import { AlignmentPositions } from "@/types";

const Home = async () => {
  return (
    <ContentAlignment direction={AlignmentPositions.vertical}>
      <h2>Enabling your Digital Journey</h2>
      <h4>A trusted technology partner for cutting-edge solutions.</h4>
    </ContentAlignment>
  );
};

export default Home;
