import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";
import { callSecureApi } from "./api";

// Mock the backend call
jest.mock("./api", () => ({
  callSecureApi: jest.fn(),
}));

describe("AI UI Tests", () => {
  test("renders input and button", () => {
    render(<App />);

    // Check text input exists
    expect(
      screen.getByPlaceholderText("Create a login page for a mobile app")
    ).toBeInTheDocument();

    // Check button exists
    expect(
      screen.getByText("Generate AI Design")
    ).toBeInTheDocument();
  });

  test("typing updates input", () => {
    render(<App />);

    const input = screen.getByPlaceholderText(
      "Create a login page for a mobile app"
    );

    fireEvent.change(input, { target: { value: "Test UI" } });

    expect(input.value).toBe("Test UI");
  });

  test("clicking generate calls backend", async () => {
    // mock backend result
    callSecureApi.mockResolvedValue({
      wireframe: [],
      colors: [],
      microcopy: []
    });

    render(<App />);

    const button = screen.getByText("Generate AI Design");

    const input = screen.getByPlaceholderText(
      "Create a login page for a mobile app"
    );

    fireEvent.change(input, { target: { value: "Dashboard UI" } });
    fireEvent.click(button);

    // Expect API call
    await waitFor(() => {
      expect(callSecureApi).toHaveBeenCalled();
    });
  });
});
