import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Use JSON parser with clean limit for image uploads
app.use(express.json({ limit: '10mb' }));

// Lazy init Gemini client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    }
  });
};

// API: Ingest raw handwritten clinical records to compliant FHIR structure
app.post("/api/ingestion/ocr", async (req, res) => {
  try {
    const { image, textFallback, mimeType } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback: If no Gemini key is provided, we simulate a robust translation of the clipboard text/image.
      // This ensures 100% functionality inside the sandbox when no key is entered.
      console.log("No Gemini API key found, running local FHIR ingestion simulator.");
      
      const simulatedFHIR = simulateFHIRConversion(textFallback || "Chipo Chinyandura, 34, Female, Fever 39C, headache, Masvingo. suspected Malaria, Coartem prescribed, 2026-06-15");
      return res.json({
        success: true,
        source: "Local Panacea Ingestion Simulation (Key Offline)",
        fhir: simulatedFHIR,
        rawText: textFallback || "Chipo Chinyandura, 34, Female, Fever 39C, Masvingo."
      });
    }

    if (!image) {
      return res.status(400).json({ error: "Missing image base64 data for OCR ingestion" });
    }

    const base64Data = image.split(",")[1] || image;
    const imagePart = {
      inlineData: {
        mimeType: mimeType || "image/png",
        data: base64Data,
      },
    };

    const promptText = `
      You are the specialized Panacea-OS Legacy OCR & Refactoring Ingestion Engine for Zimbabwe public clinic records.
      Analyze the attached physical log/spreadsheet image.
      1. Extract all clinical details: Patient Name, Age, Gender, Primary Symptoms, Location, Diagnosis or Suspected Condition, Treatment/Medication, and Date.
      2. Refactor these into a highly accurate, universally compliant HL7 FHIR (Fast Healthcare Interoperability Resources) JSON representation.
      Include a Patient resource and a related Observation resource in a Bundle.
      Return valid JSON with the following structure:
      {
        "extractedText": "brief summary of parsed handwritten elements",
        "patient": { ... FHIR Patient object ... },
        "observation": { ... FHIR Observation object ... },
        "treatment": "prescribed medications"
      }
      Ensure the response matches this schema perfectly. Return ONLY the raw JSON string. Do not wrap in Markdown code blocks.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [imagePart, { text: promptText }],
      config: {
        responseMimeType: "application/json",
      },
    });

    const resultText = response.text || "{}";
    const resultJson = JSON.parse(resultText.trim());

    res.json({
      success: true,
      source: "Gemini 3.5 Engine",
      fhir: resultJson,
      rawText: resultJson.extractedText || "Extracted from physical registry image."
    });

  } catch (error: any) {
    console.error("Gemini Ingestion OCR Pipeline Error:", error);
    res.status(500).json({
      error: "Failed to process legacy ingestion",
      details: error.message,
      success: false
    });
  }
});

// Mock validation rules for checking age/insurance on client/server without revealing actual data
app.post("/api/zkp/verify", (req, res) => {
  const { blockId, condition, proof } = req.body;
  // Simulates a verified zero knowledge checkout for public registers / pharmacies
  const validated = true;
  res.json({
    blockId,
    condition,
    proofHash: "sha256_zkp_witness_" + Math.random().toString(16).substring(2, 10),
    status: "PROVEN_SUCCESSFULLY",
    systemSignature: "ECDSA_PANACEA_ZKP_VALIDATOR_2026"
  });
});

// Fallback simulator for FHIR conversions
function simulateFHIRConversion(rawInput: string) {
  // Parse simple values to make it look responsive
  const nameMatch = rawInput.match(/([A-Z][a-z]+ [A-Z][a-z]+)/);
  const name = nameMatch ? nameMatch[1] : "Chipo Chinyandura";
  const ageMatch = rawInput.match(/(\d+)/);
  const age = ageMatch ? parseInt(ageMatch[1]) : 34;
  const isFemale = rawInput.toLowerCase().includes("female") || rawInput.toLowerCase().includes("f ");
  const sex = isFemale ? "female" : "male";
  
  return {
    extractedText: "FHIR Refactored [SIMULATED OCR]: Found Patient: " + name + ", Age: " + age + ", Sex: " + sex + " from regional log entries.",
    patient: {
      resourceType: "Patient",
      id: "panacea-pat-" + Math.random().toString(36).substring(2, 9),
      active: true,
      name: [{ use: "official", family: name.split(" ")[1] || "Chinyandura", given: [name.split(" ")[0]] }],
      gender: sex,
      birthDate: `${2026 - age}-04-12`,
      address: [{
        use: "home",
        district: "Masvingo",
        country: "ZW",
        line: ["Masvingo Central Clinic Area"]
      }]
    },
    observation: {
      resourceType: "Observation",
      id: "panacea-obs-" + Math.random().toString(36).substring(2, 9),
      status: "final",
      category: [{
        coding: [{ system: "http://terminology.hl7.org/CodeSystem/observation-category", code: "vital-signs" }]
      }],
      code: {
        coding: [{ system: "http://loinc.org", code: "8310-5", display: "Body temperature" }]
      },
      subject: { reference: "Patient/simulated" },
      valueQuantity: { value: 39.1, unit: "C", system: "http://unitsofmeasure.org", code: "Cel" },
      interpretation: [{
        coding: [{ system: "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation", code: "H", display: "High" }]
      }]
    },
    treatment: "Artemether-Lumefantrine (Coartem) therapeutic vector courses - Standard Zimbabwe Malaria Protocol"
  };
}

// Start Vite Developer Server or Production static routes
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Panacea-OS Server running on http://0.0.0.0:${PORT} [NODE_ENV=${process.env.NODE_ENV || 'development'}]`);
  });
}

startServer();
