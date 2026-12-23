/**
 * Editorial Layer-2 surfaces: ordinal/execution splitters and case-study chrome.
 *
 * Connects to:
 * - StructuredList helpers; WorkDetailPage narrative layout
 */
import { describe, expect, it } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import {
  splitExecutionSteps,
  splitOrdinalPoints,
} from "../../components/editorial/StructuredList";
import WorkDetailPage from "../../pages/portfolio/WorkDetailPage";

describe("splitOrdinalPoints", () => {
  it("splits first/second/third constraint prose into ordered points", () => {
    const body =
      "Three constraints keep a tool honest: first, fetch safely; second, carry evidence state; third, score deterministically.";
    const points = splitOrdinalPoints(body);
    expect(points).toEqual([
      "fetch safely",
      "carry evidence state",
      "score deterministically.",
    ]);
  });

  it("returns null when ordinal markers are missing", () => {
    expect(splitOrdinalPoints("Plain architectural prose without markers.")).toBeNull();
  });
});

describe("splitExecutionSteps", () => {
  it("splits multi-sentence execution bodies", () => {
    const body =
      "The extractor fetches pages. The generator produces profiles. `scoring_engine.py` computes scores. Automated tests cover cases.";
    const steps = splitExecutionSteps(body);
    expect(steps).toHaveLength(4);
    expect(steps?.[0]).toMatch(/extractor/);
  });

  it("returns null for short bodies", () => {
    expect(splitExecutionSteps("One sentence only.")).toBeNull();
  });
});

describe("WorkDetailPage editorial layout", () => {
  it("renders GTM-Strato with metadata strip, tinted sections, and insight lessons", () => {
    render(
      <MemoryRouter initialEntries={["/work/gtm-strato"]}>
        <Routes>
          <Route path="/work/:slug" element={<WorkDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Context" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Problem" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Thinking" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Outcome" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Lessons" })).toBeInTheDocument();

    expect(screen.getByText("Type")).toBeInTheDocument();
    expect(screen.getByText("Stack")).toBeInTheDocument();
    expect(
      screen.getByText(/blends stated product facts with plausible-sounding guesses/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/48 passing tests and SQLite run persistence/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Forcing pricing and commercial fields/),
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(/architectural principles/i),
    ).toBeInTheDocument();
  });
});
