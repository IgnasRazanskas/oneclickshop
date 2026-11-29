import { render, screen } from "@testing-library/react";
import Home from "@/app/page";
import { getSession } from "@/lib/session";

jest.mock("@/lib/session", () => ({ getSession: jest.fn() }));

const mockedGetSession = jest.mocked(getSession);

describe("Home page", () => {
  it("shows the sign up link when signed out", async () => {
    mockedGetSession.mockResolvedValue(null);

    render(await Home());

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Sell digital downloads from your own shop",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Create your shop" }),
    ).toHaveAttribute("href", "/sign-up");
  });

  it("links to the dashboard when signed in", async () => {
    mockedGetSession.mockResolvedValue({
      user: { id: "user-1" },
    } as Awaited<ReturnType<typeof getSession>>);

    render(await Home());

    expect(
      screen.getByRole("link", { name: "Go to dashboard" }),
    ).toHaveAttribute("href", "/dashboard");
  });
});
