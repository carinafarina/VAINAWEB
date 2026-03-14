import { expect } from "vitest";
import BemVindo from "./BemVindo";
import { render, screen } from "@testing-library/react";



test("exibe mensagem de boas vindas", () =>{
    render(<BemVindo/>)

    expect(screen.getByText("Bem vindo a aula de testes!")
    ).toBeInTheDocument();
});