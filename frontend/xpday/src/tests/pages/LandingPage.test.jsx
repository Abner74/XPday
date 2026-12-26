import { render, screen } from "@testing-library/react";
import LandingPage from "../../pages/Landing";

test("renders landing page", () => {
  render(<LandingPage />);
  expect(screen.getByText("Bem-vindo ao XPDay")).toBeInTheDocument(); // Substitua por texto real quando implementar
});
