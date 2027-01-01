import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import App from "./App";

// Clarity phones home on mount, which jsdom cannot serve.
vi.mock("react-microsoft-clarity", () => ({ clarity: { init: vi.fn() } }));

test("mounts and boots into the DEAN_OS preloader", () => {
  render(<App />);
  expect(screen.getByRole("status", { name: /loading dean longstaff's website/i })).toBeInTheDocument();
});

test("shows the AI desk visual and personal-views notes without a departmental logo", () => {
  render(<App />);
  expect(screen.getByRole("img", { name: /dean at a desk with ai agents/i })).toBeInTheDocument();
  expect(screen.getAllByText("Views my own.").length).toBeGreaterThanOrEqual(2);
  expect(screen.getByRole("link", { name: "X" })).toHaveAttribute("href", "https://x.com/DeanLongstaff3");
});
