import { render, screen } from "@testing-library/react";
import Success from "./successModal";

test("shows the celebration image when success is open", () => {
  render(<Success open onConfirm={() => {}} />);

  expect(
    screen.getByRole("img", {
      name: "Trophy for the real winners of invoice management",
    }),
  ).toBeInTheDocument();
});
