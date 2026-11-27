import { fireEvent, render, screen } from "@testing-library/react";
import ErrorModal from "./errorModal";

test("displays the provided error message", () => {
  render(<ErrorModal error="Invoice lookup failed" />);

  expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  expect(screen.getByText("Invoice lookup failed")).toBeInTheDocument();
});

test("displays the message from an Error object", () => {
  render(<ErrorModal error={new Error("Payment request failed")} />);

  expect(screen.getByText("Payment request failed")).toBeInTheDocument();
});

test("can be dismissed", () => {
  render(<ErrorModal error="Invoice lookup failed" />);

  fireEvent.click(screen.getByRole("button", { name: "Close" }));

  expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
});

test("renders nothing when there is no error", () => {
  render(<ErrorModal error={null} />);

  expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
});
