import { fireEvent, render, screen } from "@testing-library/react";
import FeeSplitter from "./feeSplitter";

test("updates the remaining amount as fees change", () => {
  render(<FeeSplitter amount={100} onConfirmSplit={() => {}} />);

  fireEvent.change(screen.getByLabelText("Platform fee"), {
    target: { value: "10" },
  });
  fireEvent.change(screen.getByLabelText("Payment provider fee"), {
    target: { value: "2.50" },
  });
  fireEvent.change(screen.getByLabelText("Logistics fee"), {
    target: { value: "5" },
  });

  expect(screen.getByText(/Remaining merchant amount:/)).toHaveTextContent("82,50");

  fireEvent.change(screen.getByLabelText("Platform fee"), {
    target: { value: "12" },
  });

  expect(screen.getByText(/Remaining merchant amount:/)).toHaveTextContent("80,50");
});

test("rejects negative fee values", () => {
  render(<FeeSplitter amount={100} onConfirmSplit={() => {}} />);
  const platformFee = screen.getByLabelText("Platform fee");

  fireEvent.change(platformFee, { target: { value: "5" } });
  fireEvent.change(platformFee, { target: { value: "-5" } });

  expect(platformFee).toHaveValue(5);
  expect(screen.getByText(/Remaining merchant amount:/)).toHaveTextContent("95,00");
});

test("blocks typing a minus sign", () => {
  render(<FeeSplitter amount={100} onConfirmSplit={() => {}} />);
  const platformFee = screen.getByLabelText("Platform fee");

  expect(fireEvent.keyDown(platformFee, { key: "-" })).toBe(false);
});
