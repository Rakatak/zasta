import { render, screen } from "@testing-library/react";
import CardContainer from "./cardContainer";

test("renders its children inside the styled section", () => {
  render(
    <CardContainer headline="Payment details">
      <p>Card content</p>
    </CardContainer>,
  );

  const content = screen.getByText("Card content");
  const headline = screen.getByRole("heading", { name: "Payment details" });
  const section = content.closest("section");

  expect(section).toBeInTheDocument();
  expect(section).toContainElement(content);
  expect(section).toHaveClass("flex", "flex-col", "rounded-lg");
  expect(headline.parentElement).toBe(section?.parentElement);
  expect(headline).toHaveClass("text-left");
});

test("applies an additional class name", () => {
  render(
    <CardContainer className="custom-card">
      <p>Card content</p>
    </CardContainer>,
  );

  expect(screen.getByText("Card content").closest("section")).toHaveClass(
    "custom-card",
  );
});
