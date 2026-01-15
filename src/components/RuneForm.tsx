import { useForm } from "react-hook-form";
import React, { useState } from "react";
import Rune from "./Rune";
import { saveAs } from "file-saver";
import { spreadNumber } from "../utils/utils";
import { Container, Form, Button } from "react-bootstrap";

interface FormData {
  number: number;
  size: number;
}

const RuneForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      size: 100,
    },
  });

  const [runeSvg, setRuneSvg] = useState<React.ReactNode | null>(null);

  const onSubmit = (data: FormData) => {
    const size = data.size || 100;
    const RuneSvg = (
      <svg width={size} data-testid="rune-svg" height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <foreignObject x="0" y="0" width="100%" height="100%">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div style={{ position: "relative" }}>
              {spreadNumber(data.number).map((item, index) => (
                <div key={index} style={{ position: "absolute", top: 0, left: 0 }}>
                  <Rune runeNumber={item.number} multiplayer={item.multiplayer} />
                </div>
              ))}
            </div>
          </div>
        </foreignObject>
      </svg>
    );
    setRuneSvg(RuneSvg);
  };

  function saveSVG() {
    const svgElement = document.querySelector("svg");
    const serializer = new XMLSerializer();
    if (svgElement) {
      const svgString = serializer.serializeToString(svgElement);

      const blob = new Blob([svgString], { type: "image/svg+xml" });
      saveAs(blob, "rune.svg");
    }
  }

  return (
    <Container className="my-4" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4 text-center">Generate Rune Form</h2>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group className="mb-3" controlId="numberInput">
          <Form.Label className="fw-bold">Number (1-9999) *</Form.Label>
          <Form.Control
            type="number"
            {...register("number", {
              required: "This field is required",
              min: { value: 1, message: "Number must be at least 1" },
              max: { value: 9999, message: "Number must be at most 9999" },
            })}
            isInvalid={!!errors.number}
          />
          <Form.Control.Feedback role="alert-number" type="invalid">
            {errors.number?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="sizeInput">
          <Form.Label className="fw-bold">Size (1-500)</Form.Label>
          <Form.Control
            type="number"
            {...register("size", {
              min: { value: 1, message: "Size must be at least 1" },
              max: { value: 500, message: "Size must be at most 500" },
            })}
            isInvalid={!!errors.size}
          />
          <Form.Control.Feedback role="alert-size" type="invalid">
            {errors.size?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Button data-testid="generate-rune-btn" variant="primary" type="submit" className="w-100 mb-3">
          Generate rune
        </Button>
      </Form>

      {runeSvg && <div className="text-center my-4">{runeSvg}</div>}

      {runeSvg && (
        <div className="text-center">
          <Button data-testid="save-rune-btn" variant="success" onClick={saveSVG}>
            Save SVG
          </Button>
        </div>
      )}
    </Container>
  );
};

export default RuneForm;
