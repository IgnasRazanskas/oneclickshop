import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders the main heading", () => {
    render(<Home />);
    const heading = screen.getByRole("heading", {
      level: 1,
      name: "One Click Shop",
    });
    expect(heading).toBeInTheDocument();
  });
});
