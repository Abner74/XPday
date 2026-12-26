import { render, screen } from "@testing-library/react";
import TasksPage from "../../pages/Tasks"; // Ajuste caminho
test("renders tasks page", () => {
  render(<TasksPage />);
  expect(screen.getByText("Bem-vindo ao XPDay")).toBeInTheDocument(); // Substitua por texto real quando implementar
});
