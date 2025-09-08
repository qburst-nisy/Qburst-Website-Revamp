import { render, screen } from "@testing-library/react";
import ContentAlignment from "../../../../../../../workplace-revamp-nextjs/workplace-fe/src/components/ContentAlignment";

import { AlignmentPositions, AlignmentTypes } from "@/types";

describe("ContentAlignment Component", () => {
  it("should render the component", () => {
    render(<ContentAlignment testId="content-alignment" />);
    expect(screen.getByTestId("content-alignment")).toBeInTheDocument();
  });
  it("should render the component with default element", () => {
    render(<ContentAlignment testId="content-alignment" />);
    expect(screen.getByTestId("content-alignment").tagName).toBe("DIV");
  });
  it("should render the component with default styles like content alignment horizontal,justify content left", () => {
    render(
      <ContentAlignment testId="content-alignment">
        {
          <>
            <div>
              <h1>Title</h1>
            </div>
            <div>
              <h2>Subtitle</h2>
            </div>
          </>
        }
      </ContentAlignment>
    );

    expect(screen.getByTestId("content-alignment")).toHaveClass(
      "contentAlignment",
      "contentAlignment__horizontal",
      "contentAlignment__justify-content-left"
    );
  });
  it("should render the component with provided styles", () => {
    render(
      <ContentAlignment
        testId="content-alignment"
        direction={AlignmentPositions.vertical}
        justifyContent={AlignmentTypes.center}
        alignItems={AlignmentTypes.center}
      >
        {
          <>
            <div>
              <h1>Title</h1>
            </div>
            <div>
              <h2>Subtitle</h2>
            </div>
          </>
        }
      </ContentAlignment>
    );
    expect(screen.getByTestId("content-alignment")).toHaveClass(
      "contentAlignment__vertical",
      "contentAlignment__align-items-center",
      "contentAlignment__justify-content-center"
    );
  });
});
