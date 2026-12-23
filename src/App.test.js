import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App, { getSum } from "./App";

describe("Calculator Form", () => {
  test("getSum returns the sum of two numbers", () => {
    expect(getSum(1, 2)).toBe(3);
    expect(getSum(-5, 10)).toBe(5);
  });

  test("renders all required elements by data-testid", () => {
    render(<App />);

    expect(screen.getByTestId("value-one-input")).toBeInTheDocument();
    expect(screen.getByTestId("value-two-input")).toBeInTheDocument();
    expect(screen.getByTestId("button-add")).toBeInTheDocument();
    expect(screen.getByTestId("result")).toBeInTheDocument();
  });

  test("calculates and displays Result: 3 when adding 1 and 2", () => {
    render(<App />);

    const inputOne = screen.getByTestId("value-one-input");
    const inputTwo = screen.getByTestId("value-two-input");
    const addButton = screen.getByTestId("button-add");
    const result = screen.getByTestId("result");

    fireEvent.change(inputOne, { target: { value: "1" } });
    fireEvent.change(inputTwo, { target: { value: "2" } });
    fireEvent.click(addButton);

    expect(result).toHaveTextContent("Result: 3");
  });
});