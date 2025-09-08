import { render, screen } from "@testing-library/react";
import Text from "..";

import { Colors } from "@/styles/color-config";
import { AlignmentTypes, FontSizes, FontWeight } from "@/types";

describe("Text Component", () => {
  it("should render the text with default element 'p'", () => {
    render(<Text content="Workplace" />);
    expect(screen.getByText("Workplace").tagName).toBe("P");
  });
  it("should render the text with  element 'div'", () => {
    render(<Text content="Workplace" element="div" />);
    expect(screen.getByText("Workplace").tagName).toBe("DIV");
  });
  it("should render the text with  element 'span'", () => {
    render(<Text content="Workplace" element="span" />);
    expect(screen.getByText("Workplace").tagName).toBe("SPAN");
  });
  it("should render the text with  element 'h1'", () => {
    render(<Text content="Workplace" element="h1" />);
    expect(screen.getByText("Workplace").tagName).toBe("H1");
  });
  it("should not render the text if content is not provided", () => {
    render(<Text content="" />);
    expect(screen.queryByText("Workplace")).not.toBeInTheDocument();
  });
  it("should apply the correct class names based on props", () => {
    render(
      <Text
        content="Workplace"
        size={FontSizes.heading1}
        weight={FontWeight.bold}
        color={Colors.RED}
        className="Text class"
        textAlignment={AlignmentTypes.center}
      />
    );
    const textElement = screen.getByText("Workplace");
    expect(textElement).toHaveClass(
      "text__size-heading1",
      "text__weight-bold",
      "text__color-red",
      "text__align-center",
      "Text class"
    );
  });
});
