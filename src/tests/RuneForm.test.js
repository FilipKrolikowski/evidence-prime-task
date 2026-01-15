import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import RuneForm from "../components/RuneForm";
import { saveAs } from "file-saver";
import { act } from "react";

jest.mock("file-saver", () => ({
  saveAs: jest.fn(),
}));

describe("RuneForm component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders form with initial elements", () => {
    render(<RuneForm />);
    expect(screen.getByLabelText(/Number \(1-9999\) \*/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Size \(1-500\)/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Generate rune/i })).toBeInTheDocument();
  });

  test("shows validation errors for invalid inputs", async () => {
    render(<RuneForm />);
    const generateButton = screen.getByTestId("generate-rune-btn");

    await act(async () => {
      fireEvent.click(generateButton);
    });
    expect(await screen.findByRole("alert-number")).toBeInTheDocument();

    const numberInput = screen.getByLabelText(/Number \(1-9999\)/);
    await act(async () => {
      fireEvent.change(numberInput, { target: { value: 0 } });
    });
    await act(async () => {
      fireEvent.click(generateButton);
    });
    expect(await screen.findByRole("alert-number")).toBeInTheDocument();

    const sizeInput = screen.getByLabelText(/Size \(1-500\)/);
    await act(async () => {
      fireEvent.change(sizeInput, { target: { value: 600 } });
    });
    await act(async () => {
      fireEvent.click(generateButton);
    });
    expect(screen.getByRole("alert-size")).toHaveTextContent("Size must be at most 500");
  });

  test("generates SVG on valid input", async () => {
    render(<RuneForm />);
    const numberInput = screen.getByLabelText(/Number \(1-9999\)/);
    const sizeInput = screen.getByLabelText(/Size \(1-500\)/);
    const generateButton = screen.getByTestId("generate-rune-btn");

    await act(async () => {
      fireEvent.change(numberInput, { target: { value: 42 } });
      fireEvent.change(sizeInput, { target: { value: 200 } });
      fireEvent.click(generateButton);
    });

    const svg = await screen.findByTestId("rune-svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("width", "200");
    expect(svg).toHaveAttribute("height", "200");
  });

  test("clicking Save SVG calls saveAs with correct blob", async () => {
    render(<RuneForm />);
    const numberInput = screen.getByLabelText(/Number \(1-9999\)/);
    const sizeInput = screen.getByLabelText(/Size \(1-500\)/);
    const generateButton = screen.getByTestId("generate-rune-btn");

    await act(async () => {
      fireEvent.change(numberInput, { target: { value: 42 } });
      fireEvent.change(sizeInput, { target: { value: 200 } });
      fireEvent.click(generateButton);
    });

    const saveButton = await screen.findByTestId("save-rune-btn");

    await act(async () => {
      fireEvent.click(saveButton);
    });

    await waitFor(() => {
      expect(saveAs).toHaveBeenCalled();
      const blobArg = saveAs.mock.calls[0][0];
      expect(blobArg).toBeInstanceOf(Blob);
      expect(saveAs).toHaveBeenCalledWith(blobArg, "rune.svg");
    });
  });
});
