import { joinClass } from "..";

describe("joinClass", () => {
  it("should return multiple classes separated by spaces when multiple classes are provided", () => {
    expect(joinClass("class1", "class2", "class3")).toBe(
      "class1 class2 class3"
    );
  });
  it("should return single classname when only one class is provided", () => {
    expect(joinClass("class1")).toBe("class1");
  });

  it("should return empty string when no classes are provided", () => {
    expect(joinClass()).toBe("");
  });
  it("should ignore null, undefined, false classes", () => {
    expect(
      joinClass("class1", null, "class2", undefined, "class3", true, false)
    ).toBe("class1 class2 class3 true");
  });
});
