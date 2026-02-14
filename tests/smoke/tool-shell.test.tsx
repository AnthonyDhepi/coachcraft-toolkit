import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ToolShell } from "@/components/ToolShell";

describe("ToolShell", () => {
  it("renders basic sections", () => {
    render(
      <ToolShell
        title="Test Tool"
        intro="intro"
        form={<div>form</div>}
        results={<div>results</div>}
        assumptions={["assumption"]}
        references={[{ label: "reference" }]}
        onReset={() => {}}
      />,
    );

    expect(screen.getByText("Test Tool")).toBeInTheDocument();
    expect(screen.getByText("Inputs")).toBeInTheDocument();
    expect(screen.getByText("Results")).toBeInTheDocument();
  });
});
