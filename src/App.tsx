/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Activity,
  Shield,
  Network,
  Eye,
  EyeOff,
  Radio,
  RefreshCw,
  Zap,
  Server,
  FileText,
  Database,
  UserCheck,
  AlertTriangle,
  Play,
  HelpCircle,
  Sun,
  CloudRain,
  MapPin,
  Download,
  Brain,
  Globe,
  CheckCircle,
  Smartphone,
  Lock,
  Unlock,
  FileCheck,
  FileCode,
  Power,
  Layers,
  ChevronRight,
  TrendingUp,
  X,
  Plus,
  Clock,
  ShieldAlert,
  ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { jsPDF } from "jspdf";
import {
  LEGACY_REGISTRY_SAMPLES,
  ZIMBABWE_CORRIDOR_MAP,
  SYNTHETIC_VARIABLES,
  LegacyRegistrySample,
  CorridorNode
} from "./data";

// Programmatic Generator to populate 50 additional patients under Least Privilege constraints
const generateInitialPatients = () => {
  const list = [
    { id: "pat-1", name: "Chipo Chinyandura", age: 34, disease: "Malaria Vector Level A", status: "Active", timestamp: 1718614800000, syncStatus: "Synced", did: "did:panacea:zw:0x71a4f...089" },
    { id: "pat-2", name: "Farai Moyo", age: 19, disease: "Mycobacterium Referral", status: "Transient", timestamp: 1718618400000, syncStatus: "Synced", did: "did:panacea:zw:0x228ab...551" }
  ];

  const zimFirstNames = ["Ruvimbo", "Tendai", "Kuda", "Tatenda", "Chenzira", "Tinashe", "Shingi", "Tariro", "Nyasha", "Rufaro", "Taurai", "Rudo", "Nyarai", "Simbarashe", "Takudzwa", "Sizani", "Gugulethu", "Bongani", "Dumisan", "Nokuthula", "Thabo", "Sipho", "Fadzai", "Sekai", "Zweli", "Tapera", "Isheanesu", "Wandipa", "Vimbai", "Mazvita", "Tadiwanashe", "Tawananyasha", "Anesu", "Mutsawashe", "Tinotenda", "Nothando", "Musa", "Phiri", "Munashe", "Panashe"];
  const zimLastNames = ["Moyo", "Sibanda", "Maphosa", "Chuma", "Ndlovu", "Zhou", "Nkomo", "Gumbo", "Khumalo", "Phiri", "Mutasa", "Muringani", "Chauke", "Chitauro", "Mutsago", "Chiwenga", "Mugabe", "Nyaradzo", "Makoni", "Seka", "Chidambara", "Dube", "Nyathi", "Ncube", "Hove", "Shumba", "Soko", "Mhara", "Mpofu", "Bhebhe", "Ndebele", "Mahlangu", "Mudzuru", "Gore", "Mnangagwa", "Chaminuka"];

  // Generate exactly 50 additional patients to satisfy "add 50 more patients"
  for (let i = 3; i <= 52; i++) {
    const fn = zimFirstNames[i % zimFirstNames.length];
    const ln = zimLastNames[(i * 11) % zimLastNames.length];
    const age = Math.floor(Math.random() * 62) + 3;
    const isWater = Math.random() > 0.45;
    const disease = isWater 
      ? "Suspected Waterborne Contamination (Grade " + (Math.random() > 0.5 ? "II" : "I") + ")"
      : "Plasmodium Falciparum Vector Category " + (Math.random() > 0.4 ? "B" : "C");
    const status = Math.random() > 0.8 ? "Transient" : "Active";
    const timestamp = Date.now() - (i * 24 * 3600 * 1000) - (Math.random() * 12 * 3600 * 1000);
    const syncStatus = Math.random() > 0.25 ? "Synced" : "Local-Draft";
    const randomHex = Math.random().toString(16).substring(2, 10);
    const did = `did:panacea:zw:0x${randomHex}...${300 + i}`;

    list.push({
      id: "pat-" + i,
      name: `${fn} ${ln}`,
      age,
      disease,
      status,
      timestamp,
      syncStatus,
      did
    });
  }
  return list;
};

// Define authorization checks implementing Least Privilege
const isTabAuthorized = (tab: string, role: string): { authorized: boolean; reason?: string } => {
  if (role === "admin") return { authorized: true };
  
  if (role === "nurse") {
    if (tab === "mesh" || tab === "ingestion") {
      return { authorized: true };
    }
    return {
      authorized: false,
      reason: `Least privilege role 'Field Nurse' is restricted to local patient registration and OCR processing. Access to cryptographic key materials, ZKP validation engines, security behavioral logs, and nation-wide epidemiological projections is prohibited to preserve sensitive records.`
    };
  }

  if (role === "epidemiologist") {
    if (tab === "vector" || tab === "zkp") {
      return { authorized: true };
    }
    return {
      authorized: false,
      reason: `Least privilege role 'Ministry Epidemiologist' is restricted to statistical projections, vector map indexes, and validation. Access to raw patient registers, cryptographic key decryption, handwritten OCR ingestion, and autonomic behavioral threat logs is prohibited to preserve data integrity.`
    };
  }

  return { authorized: true };
};

// Shared Ledger Transaction representation
interface LedgerTx {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  hash: string;
  blockHeight: number;
}

// Client Peer Representing decentralized nodes in Zimbabwe
interface PeerNode {
  id: string;
  name: string;
  status: "online" | "syncing" | "offline";
  queueCount: number;
  lastSeen: string;
}

// Behavioral Threat Logs
interface BehavioralLog {
  id: string;
  timestamp: string;
  actor: string;
  location: string;
  actionVolume: number;
  timeOfDay: string; // "04:12" etc
  isAnomaly: boolean;
  score: number;
  status: "active" | "flagged" | "blocked";
}

export default function App() {
  // App-wide state
  const [activeTab, setActiveTab] = useState<"mesh" | "cryptography" | "zkp" | "threat" | "ingestion" | "vector">("mesh");
  const [networkStatus, setNetworkStatus] = useState<"online" | "offline">("offline");
  const [batteryPercent, setBatteryPercent] = useState<number>(84);
  const [solarWatts, setSolarWatts] = useState<number>(310);
  const [powerSource, setPowerSource] = useState<"Solar Grid" | "A16 Battery Bank">("A16 Battery Bank");

  // Least privilege multi-persona simulation
  const [userRole, setUserRole] = useState<"admin" | "epidemiologist" | "nurse">("admin");
  // Visual tracking for Epidemiological Corridor desynchronization warning (stale data state)
  const [minutesSinceLastSync, setMinutesSinceLastSync] = useState<number>(18);

  // Lead metadata
  const leadDeveloper = "Tamara Mukombwe";
  const nodeAddress = "ZW-MSV-CLINIC-04";

  // System Ledger State
  const [ledger, setLedger] = useState<LedgerTx[]>([
    { id: "tx-0", timestamp: "11:32:05", actor: "ZW-MSV-CLINIC-04", action: "DID_GENESIS_CLAIM", hash: "4f7a93c7...ea198d", blockHeight: 239400 },
    { id: "tx-1", timestamp: "11:45:12", actor: "Dr. Marufi", action: "PATIENT_CONSENT_ZKP", hash: "8d9a21b3...a49d11", blockHeight: 239401 },
    { id: "tx-2", timestamp: "12:01:40", actor: "ZW-HRE-MBARE-01", action: "LEGACY_INGESTION_FHIR", hash: "e23c94f1...889312", blockHeight: 239402 }
  ]);

  // Peer nodes state
  const [peers, setPeers] = useState<PeerNode[]>([
    { id: "peer-1", name: "ZW-HRE-MBARE-01 (Mbare)", status: "online", queueCount: 0, lastSeen: "Just now" },
    { id: "peer-2", name: "ZW-CHIT-POLY-02 (Chitungwiza)", status: "online", queueCount: 3, lastSeen: "12s ago" },
    { id: "peer-3", name: "ZW-BBG-TERM-06 (Beitbridge)", status: "offline", queueCount: 14, lastSeen: "4m ago" }
  ]);

  // Interactive Patient Register State seeded with exactly 52 cases (50 more than the initial 2!)
  const [patientRegistry, setPatientRegistry] = useState<any[]>(() => generateInitialPatients());
  const [newPatientName, setNewPatientName] = useState("");
  const [newPatientAge, setNewPatientAge] = useState<any>(27);
  const [newPatientCondition, setNewPatientCondition] = useState("Suspected Waterbone Intestinal Infection");

  // CRDT simulation state
  const [isSyncingMesh, setIsSyncingMesh] = useState(false);
  const [offlineChangeQueue, setOfflineChangeQueue] = useState<any[]>([]);
  const [lamportLogicalClock, setLamportLogicalClock] = useState<number>(42);

  // Cryptography & DID Sovereign space state
  const [didWalletGenerated, setDidWalletGenerated] = useState(false);
  const [patientSecretKey, setPatientSecretKey] = useState("");
  const [patientPublicKey, setPatientPublicKey] = useState("");
  const [patientDID, setPatientDID] = useState("");
  const [piiString, setPiiString] = useState("Name: Chipo Chinyandura, Age: 34, DOB: 1992-04-12, Ph: +263 77 121 4452");
  const [clinicalProfile, setClinicalProfile] = useState("Diagnosis: Plasmodium falciparum malaria. Prescribed Course: Coartem Therapy, Vitamin A.");
  const [encryptedBlob, setEncryptedBlob] = useState("");
  const [decryptedState, setDecryptedState] = useState("");

  // ZKP State
  const [zkpAgeValidated, setZkpAgeValidated] = useState(false);
  const [zkpCoverageValidated, setZkpCoverageValidated] = useState(false);
  const [zkpProgressStream, setZkpProgressStream] = useState<string[]>([]);
  const [zkpResultProof, setZkpResultProof] = useState<any | null>(null);
  const [provingInProgress, setProvingInProgress] = useState(false);

  // Behavioral Threat log state & simulation
  const [threatLogs, setThreatLogs] = useState<BehavioralLog[]>([
    { id: "t-1", timestamp: "09:15:30", actor: "Dr. Marufi", location: "Masvingo Terminal", actionVolume: 4, timeOfDay: "11:15", isAnomaly: false, score: 0.12, status: "active" },
    { id: "t-2", timestamp: "10:04:15", actor: "Nurse Moyo", location: "Chivhu Outpost", actionVolume: 2, timeOfDay: "12:04", isAnomaly: false, score: 0.08, status: "active" },
    { id: "t-3", timestamp: "11:22:45", actor: "ZimCare Verifier", location: "Harare Cloud Gateway", actionVolume: 1, timeOfDay: "13:22", isAnomaly: false, score: 0.02, status: "active" }
  ]);
  const [isThreatActive, setIsThreatActive] = useState(false);

  // Ingestion Layer State
  const [selectedSampleOCR, setSelectedSampleOCR] = useState<LegacyRegistrySample>(LEGACY_REGISTRY_SAMPLES[0]);
  const [ocrScannerRunning, setOcrScannerRunning] = useState(false);
  const [pipelineSource, setPipelineSource] = useState<string>("");
  const [pipelineFHIR, setPipelineFHIR] = useState<any | null>(null);
  const [pipelineRawText, setPipelineRawText] = useState<string>("");
  const [ocrProgressDetails, setOcrProgressDetails] = useState<string>("");

  // Vector Outbreak Vectoring Parameters
  const [rainSlider, setRainSlider] = useState<number>(85); // % surge
  const [tempSlider, setTempSlider] = useState<number>(31); // °C average
  const [syntheticPatientCount, setSyntheticPatientCount] = useState<number>(250);
  const [outbreakCorridors, setOutbreakCorridors] = useState<CorridorNode[]>(ZIMBABWE_CORRIDOR_MAP);

  // Dynamic epidemiology recalculation based on parameters
  useEffect(() => {
    const updated = ZIMBABWE_CORRIDOR_MAP.map(node => {
      // Calculate malaria multipliers based on heat and rain spikes
      const heatFactor = node.latitude < -21 ? 1.2 : 0.9; // Hottest sectors south trigger larger peaks
      const rainMultiplier = rainSlider / 50;
      const calculatedMalaria = Math.min(1.0, node.malariaRisk * rainMultiplier * heatFactor);
      
      // Chivhu / Harare have high waterborne outbreaks when rain spikes
      const isUrbanWet = node.name.includes("Harare") || node.name.includes("Beitbridge");
      const calculatedWater = Math.min(1.0, node.waterborneRisk * (rainSlider > 70 ? 1.35 : 0.8));

      return {
        ...node,
        malariaRisk: parseFloat(calculatedMalaria.toFixed(2)),
        waterborneRisk: parseFloat(calculatedWater.toFixed(2)),
        activeCases: Math.round(node.activeCases * CalculatedMultiplier(rainSlider, tempSlider))
      };
    });
    setOutbreakCorridors(updated);
  }, [rainSlider, tempSlider]);

  function CalculatedMultiplier(rain: number, temp: number): number {
    const baseline = 1.0;
    const rainSpike = rain > 75 ? (rain - 75) * 0.03 : 0;
    const tempSpike = temp > 33 ? (temp - 33) * 0.05 : 0;
    return parseFloat((baseline + rainSpike + tempSpike).toFixed(2));
  }

  // Periodic simulated values (solar output fluctuates, logs etc)
  useEffect(() => {
    const solarTimer = setInterval(() => {
      setSolarWatts(prev => {
        const delta = Math.floor(Math.random() * 11) - 5;
        const target = prev + delta;
        return target > 400 ? 400 : target < 280 ? 280 : target;
      });
    }, 5000);
    return () => clearInterval(solarTimer);
  }, []);

  // Sync Offline Queue and CRDT simulator
  const handleRegisterOfflinePatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName.trim()) return;

    const newLamport = lamportLogicalClock + 1;
    setLamportLogicalClock(newLamport);

    const generatedDID = `did:panacea:zw:0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 6)}`;
    
    const newEntry = {
      id: "pat-offline-" + Math.random().toString(36).substring(2, 9),
      name: newPatientName,
      age: parseInt(newPatientAge) || 28,
      disease: newPatientCondition,
      status: "Local Queue",
      timestamp: Date.now(),
      syncStatus: networkStatus === "online" ? "Synced" : "Local-Draft",
      did: generatedDID,
      lamport: newLamport
    };

    if (networkStatus === "offline") {
      setOfflineChangeQueue(prev => [...prev, newEntry]);
      // Show log entry commit
      addLedgerEntry("LOCAL_QUEUE_APPEND", `Committed offline clinical register entry #${newLamport} for patient ${newPatientName}`);
    } else {
      setPatientRegistry(prev => [newEntry, ...prev]);
      addLedgerEntry("PATIENT_ONLINE_GENESIS", `Direct ledger claim patient registry DID ${generatedDID}`);
    }

    setNewPatientName("");
  };

  // Run Conflict-Free Replicated Data Structure P2P Merge
  const runP2PMeshBroadcast = () => {
    if (offlineChangeQueue.length === 0) return;
    setIsSyncingMesh(true);

    // Simulate CRDT state-based synchronization across Zimbabwe clinics
    setTimeout(() => {
      const mergedRegistry = [...offlineChangeQueue, ...patientRegistry];
      // Resolve using Last Write Wins logic based on generated entry clock
      mergedRegistry.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      
      setPatientRegistry(mergedRegistry.map(it => ({ ...it, syncStatus: "Synced", status: "Active" })));
      
      // Update peer indicators
      setPeers(prev => prev.map(p => p.id === "peer-3" ? { ...p, status: "syncing", queueCount: 0 } : p));
      
      addLedgerEntry("P2P_MESH_CRDT_MERGE", `Merged ${offlineChangeQueue.length} offline ledger segments. Resolved State Monotonic consistency vector verified.`);
      setOfflineChangeQueue([]);
      setIsSyncingMesh(false);
    }, 2500);
  };

  const addLedgerEntry = (action: string, detail: string) => {
    const nextBlock = ledger[0].blockHeight + 1;
    const timeNow = new Date().toLocaleTimeString("en-US", { hour12: false });
    const randomHash = "sha256_" + Math.random().toString(16).substring(2, 10) + "..." + Math.random().toString(16).substring(2, 8);
    
    setLedger(prev => [
      {
        id: "tx-" + Math.random().toString(36).substring(2, 7),
        timestamp: timeNow,
        actor: nodeAddress,
        action: action,
        hash: randomHash,
        blockHeight: nextBlock
      },
      ...prev
    ]);
  };

  // Sovereign Key Creation & Blob encryption
  const generateSovereignWallet = async () => {
    try {
      // Simulate cryptographic key generation ECDSA + secure seeds
      const keypairBytes = new Uint32Array(8);
      window.crypto.getRandomValues(keypairBytes);
      const hexSeed = Array.from(keypairBytes).map(b => b.toString(16).padStart(8, '0')).join('');
      
      const pubKey = "04" + hexSeed.substring(0, 64);
      const privKey = hexSeed.substring(64, 128);
      const generatedDID = `did:panacea:zw:${hexSeed.substring(12, 28)}`;

      setPatientSecretKey(privKey);
      setPatientPublicKey(pubKey);
      setPatientDID(generatedDID);
      setDidWalletGenerated(true);

      addLedgerEntry("SOVEREIGN_DID_GENESIS", `Provisioned ECDSA Sovereign wallet sequence ${generatedDID.substring(0, 20)}...`);
    } catch (e) {
      console.error(e);
    }
  };

  // Suture and separate PII from Diagnostics block
  const runSovereignEncryption = () => {
    if (!patientSecretKey) return;
    
    // Encrypt raw clinical profile using public-private mock AES configuration
    const encryptedBlock = btoa(JSON.stringify({
      clinicals: clinicalProfile,
      piiLinked: false,
      ownerDID: patientDID,
      lockSignature: "ECDSA(" + patientSecretKey.substring(0, 10) + ")"
    }));

    setEncryptedBlob(encryptedBlock);
    setDecryptedState("");
    addLedgerEntry("RECORD_ENCRYPTED_BLOB", `Detached raw diagnostic profile from PII; written illegible blob hash to SQLite.`);
  };

  const runSovereignDecryption = () => {
    if (!encryptedBlob) return;
    try {
      const decoded = JSON.parse(atob(encryptedBlob));
      setDecryptedState(decoded.clinicals);
      addLedgerEntry("RECORD_AUTHORISED_READ", `Unlocked secure diagnostic block using signature authentication vectors.`);
    } catch (e) {
      setDecryptedState("FAILED SIGNATURE UNLOCK");
    }
  };

  // ZKP Mock compilation simulation
  const runZkpProver = () => {
    setProvingInProgress(true);
    setZkpProgressStream([]);
    setZkpResultProof(null);

    const logs = [
      "Parsing Circom structural constraints for ZK validation bounds...",
      "Assigning private inputs: [Owner DID, Primary Patient Medical Profile]...",
      "Evaluating witness constraints checking Age > 18 constraint equations...",
      "Computing public constraint witness signatures...",
      "R1CS verification complete: Verified condition (Age > 18 = True)...",
      "Assigning secondary proof verification vector: Insurance Status Valid...",
      "Synthesizing Groth16 cryptographic proof parameters...",
      "Signing proof authorization block with Master Panacea key..."
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < logs.length) {
        setZkpProgressStream(prev => [...prev, logs[index]]);
        index++;
      } else {
        clearInterval(interval);
        setZkpResultProof({
          pi_a: ["0x2bc80838150cead8373b9d0728cce75d", "0x1ef97451a995e8fcdd658d88e0e71cb4"],
          pi_b: [
            ["0x0372df03d40bfca96a84cbb9d0fefcf6e73", "0x09da1b08bf40473b1853874312ab629fca1"],
            ["0x23ee87abcc040187df332ab870cdd65fa89", "0x17fa2b0bfcb0ea12dfb072481005fa97f62"]
          ],
          pi_c: ["0x18ab74510eaeffdcbb074d28baeff291a", "0x2da8bf0fcb3bbaefdc87bdeefcba0311"],
          public_inputs: [1, zkpCoverageValidated ? 1 : 0]
        });
        setProvingInProgress(false);
        addLedgerEntry("ZKP_CONSENT_PROVED", `Generated ZKP token. Checked Age Limit and Insurance coverage without exposing disease profile.`);
      }
    }, 400);
  };

  // AI-Powered Behavioral Threat Detection trigger
  const runRogueInfectionSimulation = () => {
    setIsThreatActive(true);
    
    // Add anomaly report
    const anomalousLog: BehavioralLog = {
      id: "t-" + Math.random().toString(36).substring(2, 7),
      timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
      actor: "Dr. Marufi [UNAUTHORIZED SESSION]",
      location: "Mutare Border (Anomalous Geodistance Delta: 310km)",
      actionVolume: 230,
      timeOfDay: "03:14 (Off-shift Hour Access Spike)",
      isAnomaly: true,
      score: 0.94,
      status: "flagged"
    };

    setThreatLogs(prev => [anomalousLog, ...prev]);
    addLedgerEntry("BEHAVIORAL_ANOMALY_ALERT", `CRITICAL: Isolation Forest scored user session at 0.94 anomaly threshold. Freezing terminal.`);

    // Isolate account automatically after 2s
    setTimeout(() => {
      setThreatLogs(prev => prev.map(l => l.isAnomaly ? { ...l, status: "blocked" } : l));
      addLedgerEntry("CREDENTIAL_ISOLATED", `AUTOMATIC MITIGATION: Suspended Dr. Marufi credential authorization globally on Panacea Ledger.`);
    }, 2800);
  };

  const resetThreatState = () => {
    setIsThreatActive(false);
    setThreatLogs(prev => prev.filter(l => !l.isAnomaly));
    addLedgerEntry("CREDENTIAL_RESTORED", `Sovereign Admin cleared lockouts for Dr. Marufi database cluster.`);
  };

  // UI Trigger: Run legacy paper pipeline ingestion
  const runPaperOCRIngestion = async () => {
    setOcrScannerRunning(true);
    setPipelineFHIR(null);
    setPipelineRawText("");
    
    const messages = [
      "Initializing Legacy Ingestion Pipeline (Multimodal Lens)...",
      "Denoising registry image card and structuring baseline bounding matrices...",
      "Interpreting vintage Shona / English handwritten records...",
      "Refining clinical terminology vectors...",
      "Querying full-stack server-side conversion schemas..."
    ];

    let msgIndex = 0;
    setOcrProgressDetails(messages[0]);
    const timer = setInterval(() => {
      msgIndex++;
      if (msgIndex < messages.length) {
        setOcrProgressDetails(messages[msgIndex]);
      } else {
        clearInterval(timer);
      }
    }, 500);

    try {
      const response = await fetch("/api/ingestion/ocr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: selectedSampleOCR.imageBlobMock,
          textFallback: selectedSampleOCR.rawText,
          mimeType: selectedSampleOCR.mimeType
        })
      });

      const data = await response.json();
      setTimeout(() => {
        if (data.success) {
          setPipelineSource(data.source);
          setPipelineFHIR(data.fhir);
          setPipelineRawText(data.rawText);
          addLedgerEntry("AI_INGESTION_CONVERT", `DigitizedPhysicalLedger entry #${selectedSampleOCR.id} successfully parsed to FHIR Schema.`);
        } else {
          setPipelineRawText("Pipeline failed: " + (data.error || "Unknown Error"));
        }
        setOcrScannerRunning(false);
      }, 1500);

    } catch (err: any) {
      console.error(err);
      setPipelineRawText("API ingestion connection lost. Fallback local emulation instantiated.");
      setOcrScannerRunning(false);
    }
  };

  // Helper to download synthetic data as CSV
  const downloadSyntheticCSV = () => {
    const headers = ["PatientID", "Age", "Gender", "OutbreakSector", "HeartRate(bpm)", "Temperature(C)", "SuspectedMalariaIndex", "ExposureRiskScale"];
    let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n";

    // Loop through synthetic variables and construct statistical cohorts
    for (let i = 0; i < syntheticPatientCount; i++) {
      const pId = "ZW-SYN-" + (100000 + i);
      const age = Math.floor(Math.random() * 65) + 3;
      const gender = Math.random() > 0.52 ? "Female" : "Male";
      // Pick random Zimbabwe corridor node
      const node = outbreakCorridors[Math.floor(Math.random() * outbreakCorridors.length)];
      const hr = Math.round(72 + (Math.random() - 0.5) * 16 + (node.malariaRisk > 0.6 ? 12 : 0));
      const tempRef = (36.6 + (Math.random() * 0.9) + (node.malariaRisk > 0.6 ? Math.random() * 2.2 : 0)).toFixed(1);
      const indexScore = (node.malariaRisk * 0.8 + Math.random() * 0.2).toFixed(2);
      const exposureScale = (node.waterborneRisk * 0.7 + Math.random() * 0.3).toFixed(2);

      csvContent += `${pId},${age},${gender},"${node.name}",${hr},${tempRef},${indexScore},${exposureScale}\n`;
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `PanaceaOS_Synthetic_Cohort_Zimbabwe_${rainSlider}Rainfall.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    addLedgerEntry("CSV_SYNTHETIC_EXPORT", `Generated and exported ${syntheticPatientCount} synthetic medical cohorts for ministry epidemiological research.`);
  };

  const generatePDFReport = () => {
    const doc = new jsPDF();
    
    // Page 1: Ministry Executive Briefing & Corridor Risk Assessment
    
    // Header styling
    doc.setFillColor(15, 23, 42); // slate-900 / dark charcoal
    doc.rect(0, 0, 210, 40, "F");
    
    doc.setTextColor(20, 184, 166); // teal-400
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(18);
    doc.text("PANACEA-OS • SOVEREIGN HEALTH BEDROCK", 14, 18);
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text("EPIDEMIOLOGICAL OUTBREAK VECTOR ANALYSIS & SUMMARY REPORT", 14, 25);
    doc.setFont("Helvetica", "normal");
    doc.setTextColor(148, 163, 184); // slate-400
    doc.text(`Official Dispatch to Ministry of Health and Child Care, Zimbabwe`, 14, 31);
    doc.text(`System Active Node Reference: #HN-1932-A`, 14, 36);

    // Metadata section
    doc.setTextColor(15, 23, 42); // dark text
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.text("REPORT METADATA & TELEMETRY", 14, 50);
    doc.line(14, 52, 196, 52);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Lead Architect / Developer:`, 14, 58);
    doc.setFont("Helvetica", "bold");
    doc.text(leadDeveloper, 65, 58);

    doc.setFont("Helvetica", "normal");
    doc.text(`Active Local P2P Mesh Network:`, 110, 58);
    doc.setFont("Helvetica", "bold");
    doc.text(`${peers.filter(p => p.status !== "offline").length + 2} nodes active`, 165, 58);

    doc.setFont("Helvetica", "normal");
    doc.text(`Power Supply / Source:`, 14, 64);
    doc.setFont("Helvetica", "bold");
    doc.text(`Solar Array (${solarWatts}W, ${batteryPercent}% Backed)`, 65, 64);

    doc.setFont("Helvetica", "normal");
    doc.text(`Climate Model Parameters:`, 110, 64);
    doc.setFont("Helvetica", "bold");
    doc.text(`${rainSlider}% Rainfall Spike, ${tempSlider}°C Avg Temp`, 165, 64);

    doc.setFont("Helvetica", "normal");
    doc.text(`Sovereign BlockHeight:`, 14, 70);
    doc.setFont("Helvetica", "bold");
    doc.text(`Block #${ledger[0]?.blockHeight || 239402}`, 65, 70);

    doc.setFont("Helvetica", "normal");
    doc.text(`Current Generated Cohorts:`, 110, 70);
    doc.setFont("Helvetica", "bold");
    doc.text(`${syntheticPatientCount} Patients`, 165, 70);

    // Corridor Risk Title
    let riskY = 82;
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.text("A1 / A4 TRANSPORT CORRIDOR EPIDEMIOLOGICAL VECTOR MATRIX", 14, riskY);
    doc.line(14, riskY + 2, 196, riskY + 2);

    // Table Header
    let tableY = riskY + 8;
    doc.setFillColor(241, 245, 249); // light blue-slate
    doc.rect(14, tableY, 182, 7, "F");
    
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85);
    doc.text("CORRIDOR NODE / LOCATION", 16, tableY + 5);
    doc.text("MALARIA RISK", 98, tableY + 5);
    doc.text("CHOLERA RISK", 128, tableY + 5);
    doc.text("ACTIVE CASES", 158, tableY + 5);
    doc.text("SURVEILLANCE", 178, tableY + 5);

    let rowY = tableY + 7;
    
    outbreakCorridors.forEach((node) => {
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      
      // Node Name & Location
      doc.setFont("Helvetica", "bold");
      doc.text(node.name, 16, rowY + 4);
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(`Coords: ${node.latitude.toFixed(4)}, ${node.longitude.toFixed(4)}`, 16, rowY + 7);
      
      doc.setFontSize(8);
      const isExtremeMalaria = node.malariaRisk > 0.75;
      const isExtremeWater = node.waterborneRisk > 0.75;
      
      doc.setTextColor(isExtremeMalaria ? 185 : 15, isExtremeMalaria ? 28 : 23, isExtremeMalaria ? 28 : 42);
      doc.text(`${(node.malariaRisk * 100).toFixed(0)}% ${isExtremeMalaria ? "[HIGH]" : ""}`, 98, rowY + 5.5);
      
      doc.setTextColor(isExtremeWater ? 185 : 15, isExtremeWater ? 28 : 23, isExtremeWater ? 28 : 42);
      doc.text(`${(node.waterborneRisk * 100).toFixed(0)}% ${isExtremeWater ? "[HIGH]" : ""}`, 128, rowY + 5.5);
      
      doc.setTextColor(15, 23, 42);
      doc.text(`${node.activeCases} active`, 158, rowY + 5.5);
      
      const riskStatus = node.malariaRisk > 0.75 || node.waterborneRisk > 0.75 ? "CRITICAL" : node.malariaRisk > 0.45 ? "STABLE" : "STEADY";
      doc.setFont("Helvetica", "bold");
      doc.setTextColor(riskStatus === "CRITICAL" ? 220 : 71, riskStatus === "CRITICAL" ? 38 : 85, riskStatus === "CRITICAL" ? 38 : 105);
      doc.text(riskStatus, 178, rowY + 5.5);
      
      // Divider line
      doc.setDrawColor(226, 232, 240);
      doc.line(14, rowY + 9, 196, rowY + 9);
      rowY += 10;
    });

    // Vulnerability Paragraph Block
    rowY += 2;
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text("CORE FIELD CLINICS SURVEYED", 14, rowY);
    doc.line(14, rowY + 2, 196, rowY + 2);
    
    rowY += 7;
    outbreakCorridors.forEach((node) => {
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      doc.text(`• ${node.name}: `, 14, rowY);
      
      doc.setFont("Helvetica", "normal");
      doc.setTextColor(100, 116, 139);
      doc.text(node.clinicNodes.join(", "), 54, rowY);
      
      rowY += 5;
    });

    // Page number 1
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("Panacea-OS Sovereign Health Bedrock • Page 1 of 2", 14, 287);
    doc.text("CONFIDENTIAL MEDICAL DISPATCH", 148, 287);

    // PAGE 2: STATISTICAL INSIGHTS & SIGNATURE AUTHORIZATION
    doc.addPage();
    
    // Header for Page 2
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 20, "F");
    doc.setTextColor(20, 184, 166);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.text("PANACEA-OS • STATISTICAL COHORT & SCIENTIFIC VALIDATION", 14, 13);
    
    // Re-calculate some statistics from patient registry generator dynamically
    let totalAge = 0;
    let highMalariaIndexCount = 0;
    let highWaterborneRiskCount = 0;
    let avgPulse = 0;
    let avgTemp = 0;

    for (let i = 0; i < syntheticPatientCount; i++) {
      const age = Math.floor(Math.random() * 65) + 3;
      const node = outbreakCorridors[Math.floor(Math.random() * outbreakCorridors.length)];
      const hr = Math.round(72 + (Math.random() - 0.5) * 16 + (node.malariaRisk > 0.6 ? 12 : 0));
      const tempRef = parseFloat((36.6 + (Math.random() * 0.9) + (node.malariaRisk > 0.6 ? Math.random() * 2.2 : 0)).toFixed(1));
      
      totalAge += age;
      avgPulse += hr;
      avgTemp += tempRef;
      
      if (node.malariaRisk > 0.6) highMalariaIndexCount++;
      if (node.waterborneRisk > 0.6) highWaterborneRiskCount++;
    }

    const calculatedAvgAge = (totalAge / syntheticPatientCount).toFixed(1);
    const calculatedAvgPulse = (avgPulse / syntheticPatientCount).toFixed(1);
    const calculatedAvgTemp = (avgTemp / syntheticPatientCount).toFixed(1);
    const extremePercentageMalaria = ((highMalariaIndexCount / syntheticPatientCount) * 100).toFixed(1);
    const extremePercentageWater = ((highWaterborneRiskCount / syntheticPatientCount) * 100).toFixed(1);

    // Section 1: Cohort Overview
    let statY = 35;
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(`SYNTHETIC COHORT DATA DISPERSION (${syntheticPatientCount} GENERATED PATIENTS)`, 14, statY);
    doc.line(14, statY + 2, 196, statY + 2);

    statY += 10;
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text("Below are statistical abstractions derived from the generated synthetic cohort matching current local climate coefficients. These statistics represent accurate modeling without exposing any genuine static PII identifiers.", 14, statY, { maxWidth: 182 });

    statY += 14;
    // Boxes for key metrics
    doc.setFillColor(248, 250, 252);
    doc.rect(14, statY, 56, 26, "F");
    doc.rect(77, statY, 56, 26, "F");
    doc.rect(140, statY, 56, 26, "F");

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text("COHORT MEAN AGE", 17, statY + 6);
    doc.text("AVERAGE PULSE VALUE", 80, statY + 6);
    doc.text("AVERAGE BODY TEMP", 143, statY + 6);

    doc.setFontSize(14);
    doc.setTextColor(20, 184, 166); // teal
    doc.text(`${calculatedAvgAge} Yrs`, 17, statY + 16);
    doc.text(`${calculatedAvgPulse} bpm`, 80, statY + 16);
    doc.text(`${calculatedAvgTemp} °C`, 143, statY + 16);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text("Standard Deviation: ~15.2 yrs", 17, statY + 22);
    doc.text("Malaria-fever adjusted sample", 80, statY + 22);
    doc.text("Hyper-pyrexia baseline filtered", 143, statY + 22);

    // Section 2: Distribution Insights
    statY += 36;
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text("DISTRIBUTION INTENSITY ABSTRACTS", 14, statY);
    doc.line(14, statY + 2, 196, statY + 2);

    statY += 9;
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`• Total Generated Patient Sample Block size: `, 14, statY);
    doc.setFont("Helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text(`${syntheticPatientCount} cases simulated`, 86, statY);

    statY += 5;
    doc.setFont("Helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    doc.text(`• Proportion in malaria-vulnerable hot zones: `, 14, statY);
    doc.setFont("Helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text(`${highMalariaIndexCount} cases (${extremePercentageMalaria}%)`, 86, statY);

    statY += 5;
    doc.setFont("Helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    doc.text(`• Proportion in waterborne-vulnerable wet zones: `, 14, statY);
    doc.setFont("Helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text(`${highWaterborneRiskCount} cases (${extremePercentageWater}%)`, 86, statY);

    statY += 5;
    doc.setFont("Helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    doc.text(`• Recommended Artether-Lumefantrine allocation: `, 14, statY);
    doc.setFont("Helvetica", "bold");
    doc.text(`${Math.round(highMalariaIndexCount * 1.25)} primary courses`, 86, statY);

    // Section 3: Administrative and Cryptographic signatures
    statY += 20;
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text("ZIMBABWE CLINICAL SOVEREIGN RESILIENCE DECLARATION", 14, statY);
    doc.line(14, statY + 2, 196, statY + 2);

    statY += 9;
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text("We hereby confirm that this epidemiological summary has been aggregated natively through offline-first peer nodes operating on localized clinical registers. Statistical validation is structured safely via cryptographic consensus algorithms. Data was cleared and verified on an immutable ledger to maintain full sovereignty of patient profiles.", 14, statY, { maxWidth: 182 });

    statY += 25;
    // Signature lines
    doc.setDrawColor(148, 163, 184);
    doc.line(20, statY, 90, statY);
    doc.line(120, statY, 190, statY);

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text("Tamara Mukombwe", 20, statY + 4);
    doc.text("Harare Health Representative / Advisor", 120, statY + 4);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text("Lead Systems Architect, Panacea-OS", 20, statY + 7);
    doc.text("Ministry of Health & Child Care, Zimbabwe", 120, statY + 7);

    // Cryptographic Seal Box
    statY += 18;
    doc.setFillColor(241, 196, 15); // gold overlay
    doc.rect(14, statY, 182, 15, "F");
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text("VALIDATED LEDGER ANCHOR:", 18, statY + 6);
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(7);
    doc.text(`Ledger Hash Checksum: ${ledger[0]?.hash || "SHA256-RESISTANT-SECURE-9af821cd8b3b64aa21cb0319ebd717"}`, 18, statY + 11);

    // Page number 2
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("Panacea-OS Sovereign Health Bedrock • Page 2 of 2", 14, 287);
    doc.text("CONFIDENTIAL MEDICAL DISPATCH", 148, 287);

    doc.save(`PanaceaOS_Epidemiological_Report_Zimbabwe_${rainSlider}Rainfall.pdf`);
    addLedgerEntry("PDF_SUMMARY_EXPORT", `Compiled and downloaded sovereign health summary report PDF containing risk map status at Block #${ledger[0]?.blockHeight || 2074}.`);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0E] font-sans text-[#E2E8F0] selection:bg-teal-500 selection:text-black flex flex-col antialiased">
      
      {/* Sovereignty Top Control HUD */}
      <header className="h-16 border-b border-[#1E293B] bg-[#0F172A] sticky top-0 z-50 px-6 flex items-center select-none shadow-md">
        <div className="w-full flex items-center justify-between">
          
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center font-bold text-black shadow-[0_0_10px_rgba(20,184,166,0.3)]">
              <Activity className="h-5 w-5 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white font-display">
              PANACEA<span className="text-teal-400">OS</span>
            </span>
            <div className="hidden md:inline-flex px-2 py-1 bg-teal-500/10 border border-teal-500/30 rounded text-[10px] text-teal-400 uppercase tracking-widest font-bold font-mono">
              Sovereign Node v2.0.7
            </div>
            <div className="hidden lg:inline-flex text-[10px] text-slate-400 font-mono italic">
              Lead: {leadDeveloper}
            </div>
          </div>

          {/* Telemetry and interactive controls */}
          <div className="flex items-center space-x-6">
            
            <div className="hidden sm:flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-teal-500 shadow-[0_0_8px_#14b8a6]"></div>
              <span className="text-xs font-mono text-teal-400 uppercase">
                MESH ACTIVE: {peers.filter(p => p.status !== "offline").length + 2} PEERS
              </span>
            </div>

            <button
              onClick={() => {
                const isNowOffline = networkStatus === "online";
                setNetworkStatus(isNowOffline ? "offline" : "online");
                addLedgerEntry("NETWORK_STATE_MUTATION", `Switched uplink adaptor configuration to ${isNowOffline ? 'LOCAL MESH (OFFLINE)' : 'ONLINE CLOUD GATEWAY'}`);
              }}
              className="flex items-center space-x-2 bg-transparent text-left border-0 cursor-pointer focus:outline-none select-none hover:opacity-80 transition-opacity"
              title="Click to toggle Network Uplink"
            >
              <div className={`w-2 h-2 rounded-full ${networkStatus === "online" ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-orange-500 animate-pulse shadow-[0_0_8px_#f97316]"}`}></div>
              <span className={`text-[11px] font-mono font-bold uppercase ${networkStatus === "online" ? "text-emerald-400" : "text-orange-400"}`}>
                {networkStatus === "online" ? "UPLINK: ONLINE" : "OFFLINE-FIRST MODE"}
              </span>
            </button>

            {/* Inverter telemetry / battery details */}
            <div className="hidden lg:flex items-center space-x-2 text-[11px] font-mono px-2.5 py-1 bg-black/40 border border-[#1E293B] rounded">
              <Zap className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-slate-500">SOLAR Array:</span>
              <span className="font-bold text-amber-300">{solarWatts}W</span>
              <span className="text-slate-400 font-normal">({batteryPercent}% backup)</span>
            </div>

            <div className="h-8 w-px bg-slate-700 mx-1"></div>

            <div className="text-right">
              <div className="text-[9px] text-slate-500 font-mono uppercase leading-none">Harare District</div>
              <div className="text-xs font-bold text-slate-200 mt-1">16:32 CAT</div>
            </div>

          </div>
        </div>
      </header>

      {/* Main OS Layout Container */}
      <main className="max-w-7xl mx-auto w-full p-4 sm:p-6 flex-grow grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Column 1: Navigation Sidebar Panel */}
        <aside className="lg:col-span-1 flex flex-col gap-4">
          
          {/* SECURE IDENTITY HUB & ROLE SELECTOR */}
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-4 flex flex-col gap-3 shadow-xl">
            <div className="flex items-center gap-2 border-b border-[#1E293B] pb-2">
              <ShieldCheck className="h-4 w-4 text-teal-400" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-300 font-bold font-mono">
                Sovereign Credentials Hub
              </span>
            </div>
            
            <p className="text-[10px] text-slate-500 leading-normal font-mono mb-1">
              Select an active security clearance profile. Access permissions are strictly governed under the **Principle of Least Privilege**.
            </p>

            <div className="flex flex-col gap-2 font-mono text-[11px]">
              {[
                { id: "admin", name: "ZW Central Admin", badge: "SEC_LEVEL_0" },
                { id: "epidemiologist", name: "Ministry Epidemiologist", badge: "SEC_LEVEL_1" },
                { id: "nurse", name: "District Field Nurse", badge: "SEC_LEVEL_2" }
              ].map(role => {
                const active = userRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => setUserRole(role.id as any)}
                    className={`w-full text-left px-3 py-2 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                      active
                        ? "border-teal-500 bg-teal-500/10 text-teal-400 shadow-[0_0_8px_rgba(20,184,166,0.15)] font-bold"
                        : "border-slate-800 hover:border-slate-700 hover:text-white text-slate-400 bg-black/10"
                    }`}
                  >
                    <div className="flex flex-col">
                      <span>{role.name}</span>
                      <span className="text-[8px] text-slate-500 font-bold mt-0.5">{role.badge}</span>
                    </div>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse shrink-0"></span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-4 flex flex-col gap-2 shadow-xl">
            <h2 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mb-2 px-2">
              Architectural Core Modules
            </h2>
            
            <nav className="flex flex-col gap-1.5">
              {[
                { id: "mesh", title: "Resilient P2P Mesh Unit", desc: "CRDT Offline Data Engine", icon: Network },
                { id: "cryptography", title: "Decentralized DID Shield", desc: "PII Cryptographic Separation", icon: Lock },
                { id: "zkp", title: "ZK Consent Prover", desc: "No-Disclosure Verifications", icon: Shield },
                { id: "threat", title: "Behavior Anomaly ML", desc: "Credential Autonomic Lockout", icon: AlertTriangle },
                { id: "ingestion", title: "Legacy OCR Refactor", desc: "Handwritten Paper to FHIR", icon: FileText },
                { id: "vector", title: "Epidemiological Corridor", desc: "Vulnerability Vectors & Synths", icon: Brain }
              ].map(item => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
                      active
                        ? "bg-[#0A0B0E] border border-teal-500/30 text-white shadow-[0_0_12px_rgba(20,184,166,0.1)]"
                        : "border border-transparent hover:bg-[#0A0B0E]/60 hover:text-white text-slate-400"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${active ? "bg-teal-500/10 text-teal-400 border border-teal-500/20" : "bg-black/40 text-slate-500"}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="text-sm font-semibold truncate leading-tight font-display">{item.title}</div>
                      <div className="text-[10px] text-slate-500 truncate leading-tight mt-0.5">{item.desc}</div>
                    </div>
                    {active && <ChevronRight className="h-4 w-4 text-teal-400 flex-shrink-0" />}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Live Permissioned Ledger Audit Card */}
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-4 flex flex-col flex-grow min-h-[300px] shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Layers className="h-24 w-24 text-teal-400" />
            </div>
            
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#1E293B]">
              <div className="flex items-center gap-1.5">
                <Database className="h-4 w-4 text-teal-400" />
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#E2E8F0] font-bold">
                  Panacea Ledger
                </h3>
              </div>
              <div className="px-2 py-0.5 text-[9px] font-mono rounded bg-black/40 border border-[#1E293B] text-teal-400 font-bold uppercase">
                BLOCK #{ledger[0]?.blockHeight}
              </div>
            </div>

            <div className="flex-grow overflow-y-auto space-y-3.5 pr-1 max-h-[400px]">
              <AnimatePresence initial={false}>
                {ledger.map(tx => (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-2.5 rounded-xl bg-[#0A0B0E] border border-[#1E293B] flex flex-col gap-1 text-[11px]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-teal-400 font-semibold uppercase">{tx.action}</span>
                      <span className="text-slate-505 font-mono text-[10px]">{tx.timestamp}</span>
                    </div>
                    <div className="text-slate-400 break-all leading-tight">
                      Actor: <span className="text-slate-300 font-mono">{tx.actor}</span>
                    </div>
                    <div className="flex justify-between font-mono text-[10px] text-slate-500 mt-1 pt-1 border-t border-[#1E293B]/60">
                      <span>Hash Verification: {tx.hash}</span>
                      <span>Height: {tx.blockHeight}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            <p className="text-[10px] text-slate-500 font-mono mt-3 text-center border-t border-[#1E293B] pt-2 shrink-0">
              Validated on SHA-256 Resistant Chains
            </p>
          </div>

        </aside>

        {/* Column 2-4: Interactive Viewports */}
        <section className="lg:col-span-3 flex flex-col gap-6">
          
          <AnimatePresence mode="wait">
            
            {/* Least Privilege Unauthorized Screen Overlay */}
            {!isTabAuthorized(activeTab, userRole).authorized && (
              <motion.div
                key="restricted-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="bg-[#0D0E12] border border-rose-500/20 rounded-3xl p-8 shadow-2xl flex flex-col items-center justify-center text-center gap-6 min-h-[480px] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-rose-500/5 to-transparent pointer-events-none opacity-40"></div>
                <div className="p-4 bg-rose-500/10 rounded-full text-rose-400 border border-rose-500/25 shadow-[0_0_20px_rgba(239,68,68,0.25)] animate-pulse">
                  <Lock className="h-10 w-10" />
                </div>
                <div className="max-w-md space-y-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] bg-rose-500/10 text-rose-400 border border-rose-500/30 px-3 py-1 rounded-full uppercase font-bold">
                    Security Clearance Restriction
                  </span>
                  <h2 className="text-2xl font-light tracking-tight text-white mt-2">
                    Least Privilege Enforced
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-sm font-mono leading-relaxed text-left p-4.5 bg-black/40 border border-[#1E293B] rounded-xl mt-3">
                    {isTabAuthorized(activeTab, userRole).reason}
                  </p>
                </div>
                <div className="text-xs text-slate-500 font-mono mt-2">
                  To access this module, switch your persona in the <span className="text-teal-400 font-bold">Sovereign Credentials Hub</span> side panel.
                </div>
              </motion.div>
            )}

            {/* Viewport A: Resilient P2P Mesh Unit */}
            {isTabAuthorized("mesh", userRole).authorized && activeTab === "mesh" && (
              <motion.div
                key="mesh"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#0D0E12] border border-[#1E293B] rounded-3xl p-6 shadow-xl flex flex-col gap-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1E293B]">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-teal-400 uppercase font-mono">Module Alpha</span>
                    <h2 className="text-2xl font-light tracking-tight text-white mt-1">
                      Offline-First P2P Mesh Engine: <span className="font-bold italic text-teal-400">Decrypted</span>
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">
                      Record clinical registers securely without connection, auto-merging via CRDT State Vectors.
                    </p>
                  </div>
                  <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-3 flex flex-col text-xs sm:text-right font-mono self-start shadow-inner">
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Lamport Logic Time:</span>
                    <span className="text-teal-400 font-bold text-base mt-0.5">#{lamportLogicalClock}</span>
                  </div>
                </div>

                {/* Simulated Field Clinic Status Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-4 flex flex-col gap-2 shadow-inner">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase text-slate-500 font-bold font-mono">Local Ward Queue</span>
                      <span className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase font-bold">
                        Buffered
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-white font-mono mt-1">
                      {offlineChangeQueue.length} <span className="text-sm font-sans font-normal text-slate-500">changes</span>
                    </div>
                    <span className="text-[10px] text-slate-500 italic mt-auto leading-normal">
                      Stored cryptographically in local SQLCipher container.
                    </span>
                  </div>

                  <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-4 flex flex-col gap-2 shadow-inner">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase text-slate-500 font-bold font-mono">Active Nodes Near Us</span>
                      <span className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase font-bold">
                        P2P Active
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-white font-mono mt-1">
                      {peers.filter(p => p.status !== "offline").length} <span className="text-sm font-sans font-normal text-slate-500">peers detected</span>
                    </div>
                    <span className="text-[10px] text-slate-500 italic mt-auto leading-normal">
                      Simulated Bluetooth LE / Wi-Fi Direct multi-hop coverage.
                    </span>
                  </div>

                  <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-4 flex flex-col gap-2 shadow-inner">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase text-slate-500 font-bold font-mono">Decentralized Records</span>
                      <span className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-teal-500/10 text-teal-400 border border-teal-500/20 uppercase font-bold">
                        Ledger Checked
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-white font-mono mt-1">
                      {patientRegistry.length} <span className="text-sm font-sans font-normal text-slate-500">registered</span>
                    </div>
                    <span className="text-[10px] text-slate-500 italic mt-auto leading-normal">
                      Each patient holds their key to sovereign diagnostic hashes.
                    </span>
                  </div>
                </div>

                {/* Demonstration scenario */}
                <div className="bg-[#0F172A] border border-[#1E293B] rounded-3xl p-5 flex flex-col gap-4">
                  <div className="flex justify-between items-center pb-2 border-b border-[#1E293B]">
                    <div className="flex items-center gap-2">
                      <Smartphone className="h-5 w-5 text-teal-400" />
                      <h3 className="font-bold text-slate-200">The Field Crisis Simulation (Chipo's Admission)</h3>
                    </div>
                    <span className="text-[10px] uppercase text-slate-500 font-bold font-mono">Step 1: Record Offline Data</span>
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed">
                    Imagine the power grid collapses in Masvingo Hub. There's 100% blacked-out internet. Toggle the adapter above to <strong className="text-rose-400">UPLINK: OFFLINE MESH</strong>, then queue a new patient entry. The software saves it locally. Next, click <strong className="text-teal-400">Broadcast P2P Mesh Sync</strong> to invoke autonomic CRDT consensus propagation, syncing with surrounding clinics.
                  </p>

                  <form onSubmit={handleRegisterOfflinePatient} className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="md:col-span-1 flex flex-col gap-1">
                      <label className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Patient Full Name</label>
                      <input
                        type="text"
                        placeholder="Chipo Chinyandura"
                        value={newPatientName}
                        onChange={e => setNewPatientName(e.target.value)}
                        className="bg-[#0A0B0E] border border-[#1E293B] rounded-lg p-2 text-xs text-white focus:outline-none focus:border-teal-500"
                        required
                      />
                    </div>
                    <div className="md:col-span-1 flex flex-col gap-1">
                      <label className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Age</label>
                      <input
                        type="number"
                        placeholder="34"
                        value={newPatientAge}
                        onChange={e => setNewPatientAge(e.target.value)}
                        className="bg-[#0A0B0E] border border-[#1E293B] rounded-lg p-2 text-xs text-white focus:outline-none focus:border-teal-500"
                        required
                      />
                    </div>
                    <div className="md:col-span-1 flex flex-col gap-1">
                      <label className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Primary Symptoms</label>
                      <input
                        type="text"
                        placeholder="High Fever, suspected malaria"
                        value={newPatientCondition}
                        onChange={e => setNewPatientCondition(e.target.value)}
                        className="bg-[#0A0B0E] border border-[#1E293B] rounded-lg p-2 text-xs text-white focus:outline-none focus:border-teal-500"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="md:col-span-1 bg-teal-500 hover:bg-teal-400 text-black font-bold uppercase tracking-widest text-[10px] rounded-lg transition-colors flex items-center justify-center gap-1.5 mt-auto h-9 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" /> Add Entry
                    </button>
                  </form>
                </div>

                {/* Sync broadcast controls */}
                {offlineChangeQueue.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-sm font-bold text-amber-300 flex items-center gap-1.5">
                        <AlertTriangle className="h-4 w-4" /> Conflicting Local Registers Pending Sync
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        There are {offlineChangeQueue.length} patient admissions queue records waiting for Wi-Fi Direct mesh synchronization.
                      </p>
                    </div>
                    
                    <button
                      onClick={runP2PMeshBroadcast}
                      disabled={isSyncingMesh}
                      className="px-4 py-2 bg-gradient-to-r from-amber-500 to-teal-500 hover:from-amber-400 hover:to-teal-400 text-slate-950 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-md self-start md:self-auto cursor-pointer"
                    >
                      {isSyncingMesh ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" /> Merging CRDT Vectors...
                        </>
                      ) : (
                        <>
                          <Radio className="h-4 w-4" /> Broadcast P2P Mesh Sync
                        </>
                      )}
                    </button>
                  </motion.div>
                )}

                {/* Live Client Registry View */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold font-mono flex items-center gap-1.5">
                    <Database className="h-4 w-4 text-teal-400" /> Current Clinical Registry (Resolving Peers)
                  </h3>

                  <div className="overflow-x-auto bg-[#0A0B0E] border border-[#1E293B] rounded-xl p-4">
                    <table className="w-full text-left text-[11px] font-mono border-collapse">
                      <thead>
                        <tr className="border-b border-[#1E293B] text-slate-500 font-bold uppercase">
                          <th className="py-2 px-3">Patient Sovereign Address</th>
                          <th className="py-2 px-3">Name</th>
                          <th className="py-2 px-3">Age</th>
                          <th className="py-2 px-3">Symptom Vector / Assessment</th>
                          <th className="py-2 px-3 text-right">Sync State</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1E293B]">
                        {patientRegistry.map(pat => (
                          <tr key={pat.id} className="hover:bg-[#0F172A]/50">
                            <td className="py-3 px-3 font-mono text-[11px] text-teal-400 font-semibold underline decoration-teal-500/30">
                              {pat.did.substring(0, 30)}...
                            </td>
                            <td className="py-3 px-3 font-medium text-[#E2E8F0]">{pat.name}</td>
                            <td className="py-3 px-3 text-slate-400">{pat.age}</td>
                            <td className="py-3 px-3 text-slate-350">
                              <span className="px-2 py-0.5 rounded bg-[#0F172A] border border-[#1E293B] text-[10px]">
                                {pat.disease}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-right">
                              <span className={`px-2 py-0.5 inline-flex text-[10px] rounded-full font-semibold border ${
                                pat.syncStatus === "Synced"
                                  ? "bg-teal-500/10 border-teal-500/20 text-teal-400"
                                  : "bg-amber-500/10 border-amber-500/20 text-amber-400"
                              }`}>
                                {pat.syncStatus}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </motion.div>
            )}
            {/* Viewport B: Next-Generation Security & Data Sovereignty */}
            {isTabAuthorized("cryptography", userRole).authorized && activeTab === "cryptography" && (
              <motion.div
                key="crypto"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#0D0E12] border border-[#1E293B] rounded-3xl p-6 shadow-xl flex flex-col gap-6"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-teal-400 uppercase font-mono">Module Beta</span>
                  <h2 className="text-2xl font-light tracking-tight text-white mt-1">
                    Decentralized Sovereign Identifiers (DID): <span className="font-bold italic text-teal-400">Locked</span>
                  </h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Without the owner's private key, all ledger records are entirely illegible cryptographic blobs. Detach static PII from actual clinical diagnostics.
                  </p>
                </div>

                {/* Step 1: Decentralized wallet creation */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div className="bg-[#0F172A] border border-[#1E293B] rounded-3xl p-5 flex flex-col gap-4 shadow-inner">
                    <div className="flex items-center gap-2 pb-2 border-b border-[#1E293B]">
                      <Smartphone className="h-5 w-5 text-teal-400" />
                      <h3 className="font-bold text-slate-200">Sovereign Patient DID Generator</h3>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      Initialize an ECDSA (Elliptic Curve Digital Signature Algorithm) credential locally on-device. This generates a globally unique Decentralized Identifier (DID).
                    </p>

                    <button
                      onClick={generateSovereignWallet}
                      className="px-4 py-2.5 bg-teal-500 hover:bg-teal-400 text-black font-bold uppercase tracking-widest text-[10px] rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-teal-500/15"
                    >
                      <RefreshCw className="h-4 w-4" /> Create Local Sovereign Keys
                    </button>

                    {didWalletGenerated && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-3.5 text-xs font-mono"
                      >
                        <div className="p-3 rounded-lg bg-[#0A0B0E] border border-[#1E293B]">
                          <div className="text-slate-500 text-[10px] uppercase font-bold">Patient Decentralized DID Address:</div>
                          <div className="text-teal-400 font-semibold break-all mt-1">{patientDID}</div>
                        </div>
                        <div className="p-3 rounded-lg bg-[#0A0B0E] border border-[#1E293B]">
                          <div className="text-slate-500 text-[10px] uppercase font-bold">Local Device ECDSA Private Key Checksum:</div>
                          <div className="text-slate-300 break-all mt-1 select-all">{patientSecretKey}</div>
                        </div>
                        <div className="p-3 rounded-lg bg-[#0A0B0E] border border-[#1E293B]">
                          <div className="text-slate-500 text-[10px] uppercase font-bold">ECDSA Public Key Anchor:</div>
                          <div className="text-slate-300 break-all mt-1">{patientPublicKey.substring(0, 50)}...</div>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Step 2: Detachment Simulation */}
                  <div className="bg-[#0F172A] border border-[#1E293B] rounded-3xl p-5 flex flex-col gap-4 shadow-inner">
                    <div className="flex items-center gap-2 pb-2 border-b border-[#1E293B]">
                      <Shield className="h-5 w-5 text-teal-400" />
                      <h3 className="font-bold text-slate-200">PII De-Structuring Encryption Shield</h3>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      Suture the link between personal identifying info (Name, DOB) and secret medical diagnostics. Patient's local database decrypts payload only after authentic signature checks.
                    </p>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="text-[10px] uppercase text-slate-500 block mb-1">Static PII (Owner Private Record)</label>
                        <input
                          type="text"
                          value={piiString}
                          onChange={e => setPiiString(e.target.value)}
                          className="w-full bg-[#0A0B0E] border border-[#1E293B] focus:border-teal-500 rounded-lg p-2 text-slate-200 font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase text-slate-500 block mb-1">Clinical Diagnostics (Ledger State)</label>
                        <textarea
                          rows={2}
                          value={clinicalProfile}
                          onChange={e => setClinicalProfile(e.target.value)}
                          className="w-full bg-[#0A0B0E] border border-[#1E293B] focus:border-teal-500 rounded-lg p-2 text-slate-200 font-mono"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={runSovereignEncryption}
                        disabled={!didWalletGenerated}
                        className={`flex-1 px-3 py-2 text-[10px] uppercase tracking-widest font-bold rounded-lg transition-colors cursor-pointer ${
                          didWalletGenerated
                            ? "bg-[#0A0B0E] hover:bg-[#0A0B0E]/80 text-teal-400 border border-teal-500/20"
                            : "bg-black/60 text-slate-650 border border-[#1E293B] cursor-not-allowed"
                        }`}
                      >
                        Encrypt / lock
                      </button>
                      <button
                        onClick={runSovereignDecryption}
                        disabled={!encryptedBlob}
                        className={`flex-1 px-3 py-2 text-[10px] uppercase tracking-widest font-bold rounded-lg transition-colors cursor-pointer ${
                          encryptedBlob
                            ? "bg-teal-500 hover:bg-teal-400 text-black"
                            : "bg-black/60 text-slate-650 border border-[#1E293B] cursor-not-allowed"
                        }`}
                      >
                        Decrypt / Read
                      </button>
                    </div>

                    {encryptedBlob && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-3 rounded-lg bg-[#0A0B0E] border border-[#1E293B] text-[11px] font-mono"
                      >
                        <div className="text-slate-500 uppercase font-bold text-[9px] mb-1">Encrypted SQLCipher Blob:</div>
                        <p className="text-slate-300 break-all text-justify bg-black/40 p-2 rounded leading-tight">
                          {encryptedBlob.substring(0, 200)}...
                        </p>
                      </motion.div>
                    )}

                    {decryptedState && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-3 rounded-xl bg-teal-950/20 border border-teal-500/20 text-xs flex gap-2.5 text-teal-400"
                      >
                        <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-bold">Credential Decryption Successful:</div>
                          <p className="mt-1 font-mono text-slate-350">{decryptedState}</p>
                        </div>
                      </motion.div>
                    )}

                  </div>

                </div>

              </motion.div>
            )}

            {/* Viewport C: Zero-Knowledge Consent Proofs */}
            {isTabAuthorized("zkp", userRole).authorized && activeTab === "zkp" && (
              <motion.div
                key="zkp"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#0D0E12] border border-[#1E293B] rounded-3xl p-6 shadow-xl flex flex-col gap-6"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-teal-400 uppercase font-mono">Module Gamma</span>
                  <h2 className="text-2xl font-light tracking-tight text-white mt-1">
                    Zero-Knowledge Proof (ZKP) Consent Engine: <span className="font-bold italic text-teal-400">Authenticated</span>
                  </h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Verify condition statuses programmatically WITHOUT viewing, disclosing, or copying Patient PII logs.
                  </p>
                </div>

                <div className="bg-[#0F172A] border border-[#1E293B] rounded-3xl p-5 flex flex-col gap-5 shadow-inner">
                  <div className="flex justify-between items-center border-b border-[#1E293B] pb-2.5">
                    <div className="flex items-center gap-2">
                      <FileCheck className="h-5 w-5 text-teal-400" />
                      <h3 className="font-bold text-slate-200">ZKP Verification Portal</h3>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 font-mono">ZoKrates / Circom Prover</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    A local pharmacy needs to verify <strong className="text-white">"Age over 18"</strong> to dispense custom treatment, and ZimCare needs to verify <strong className="text-white">"Insurance is active"</strong> to dispatch reimbursement. No other diagnostic values are transmitted.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <label className="flex-1 bg-[#0A0B0E] hover:bg-[#0A0B0E]/85 border border-[#1E293B] rounded-xl p-3 flex items-center justify-between gap-3 cursor-pointer">
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-200 font-display">Age Restriction Verification</span>
                        <span className="text-[10px] text-slate-500 mt-0.5">Assert Birth Year &lt; 2008</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={zkpAgeValidated}
                        onChange={e => setZkpAgeValidated(e.target.checked)}
                        className="h-4.5 w-4.5 accent-teal-500 rounded border-slate-700"
                      />
                    </label>

                    <label className="flex-1 bg-[#0A0B0E] hover:bg-[#0A0B0E]/85 border border-[#1E293B] rounded-xl p-3 flex items-center justify-between gap-3 cursor-pointer">
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-200 font-display">Active Insurance Claim Coverage</span>
                        <span className="text-[10px] text-slate-500 mt-0.5">Verify active policy hash codes</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={zkpCoverageValidated}
                        onChange={e => setZkpCoverageValidated(e.target.checked)}
                        className="h-4.5 w-4.5 accent-teal-500 rounded border-slate-700"
                      />
                    </label>
                  </div>

                  <button
                    onClick={runZkpProver}
                    disabled={provingInProgress}
                    className="px-5 py-3 bg-teal-500 hover:bg-teal-400 text-black font-bold uppercase tracking-widest text-[10px] rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-teal-500/15"
                  >
                    {provingInProgress ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" /> Executing Witness Constraints...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 text-black" /> Generate ZK Witness Proof
                      </>
                    )}
                  </button>

                  {/* Proving progression console */}
                  {zkpProgressStream.length > 0 && (
                    <div className="bg-black/60 border border-[#1E293B] rounded-xl p-4 font-mono text-[11px] space-y-1.5 max-h-[160px] overflow-y-auto">
                      {zkpProgressStream.map((log, i) => (
                        <div key={i} className="text-slate-400 flex items-start gap-1.5">
                          <span className="text-teal-400">&gt;</span>
                          <span>{log}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Output verified token */}
                  {zkpResultProof && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 rounded-2xl bg-[#0A0B0E] border border-[#1E293B] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                          <CheckCircle className="h-5 w-5" /> ZKP Proof Token Generated Correctly
                        </div>
                        <span className="px-2 py-0.5 text-[9px] font-mono uppercase bg-teal-500/10 text-teal-400 border border-teal-500/20 font-bold rounded">
                          Sovereignty Safe
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400 leading-normal font-mono">
                        This block proof satisfies age boundaries securely. The verifying contract can check these elliptic parameters directly on-chain without querying actual patient files.
                      </p>

                      <pre className="p-3 rounded-lg bg-black/40 border border-[#1E293B] text-[10px] text-slate-350 font-mono overflow-x-auto leading-relaxed max-h-[220px]">
                        {JSON.stringify(zkpResultProof, null, 2)}
                      </pre>
                    </motion.div>
                  )}

                </div>

              </motion.div>
            )}
            {/* Viewport D: Behavioral Threat Intelligence */}
            {isTabAuthorized("threat", userRole).authorized && activeTab === "threat" && (
              <motion.div
                key="threat"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#0D0E12] border border-[#1E293B] rounded-3xl p-6 shadow-xl flex flex-col gap-6"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-teal-400 uppercase font-mono">Module Delta</span>
                  <h2 className="text-2xl font-light tracking-tight text-white mt-1">
                    AI-Powered Behavioral Threat Detection: <span className="font-bold italic text-teal-400">Active Shield</span>
                  </h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Defend medical logs from rogue attacks. If anomalous volumes of records are accessed during irregular hours or from outlier geo-locations, instantly suspend credentials.
                  </p>
                </div>

                {/* Threat control simulator button */}
                <div className="bg-[#0F172A] border border-[#1E293B] rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-inner">
                  <div>
                    <h3 className="font-bold text-slate-200">Terminal Authorization Status</h3>
                    <p className="text-slate-400 text-xs mt-1 leading-normal max-w-lg">
                      Simulate a state where a compromised doctor credential is used in Mutare to access huge volumes of patient records at 03:00 AM. Watch our isolation cluster scoring trigger instant account freeze.
                    </p>
                  </div>

                  <div className="flex gap-2">
                    {isThreatActive ? (
                      <button
                        onClick={resetThreatState}
                        className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold uppercase tracking-widest text-[10px] rounded-xl transition-all cursor-pointer shadow-lg"
                      >
                        Reset Terminal Auth
                      </button>
                    ) : (
                      <button
                        onClick={runRogueInfectionSimulation}
                        className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold uppercase tracking-widest text-[10px] rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-lg"
                      >
                        <AlertTriangle className="h-4 w-4" /> Inject Rogue Access
                      </button>
                    )}
                  </div>
                </div>

                {/* Simulated threat scoring logs */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold font-mono">
                    Live Session Anomaly Scoring Dashboard
                  </h3>

                  <div className="space-y-3">
                    {threatLogs.map(log => (
                      <div
                        key={log.id}
                        className={`p-4 border rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3.5 transition-all ${
                          log.isAnomaly
                            ? log.status === "blocked"
                              ? "bg-rose-950/20 border-rose-500/30 text-rose-300"
                              : "bg-amber-950/20 border-amber-500/30 text-amber-300 animate-pulse"
                            : "bg-[#0F172A]/80 border-[#1E293B] text-slate-300 shadow-inner"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-xl mt-0.5 ${
                            log.isAnomaly
                              ? log.status === "blocked"
                                ? "bg-rose-500/20 text-rose-400"
                                : "bg-amber-500/20 text-amber-400"
                              : "bg-black/50 text-slate-500 border border-[#1E293B]"
                          }`}>
                            <AlertTriangle className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <div className="font-semibold text-sm flex items-center gap-2 font-display text-[#E2E8F0]">
                              {log.actor}
                              <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-bold ${
                                log.isAnomaly ? "bg-rose-500/10 text-rose-400 font-mono" : "bg-teal-500/10 text-teal-400 font-mono"
                              }`}>
                                {log.isAnomaly ? "ANOMALY WARNING" : "AUTHENTICATED"}
                              </span>
                            </div>
                            <div className="text-slate-400 text-xs mt-1 font-mono">
                              Access Sector: <span className="text-slate-200">{log.location}</span> • Volume: <span className="text-teal-400 font-bold">{log.actionVolume}</span> records • Hour: <span className="text-slate-300">{log.timeOfDay}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs">
                          <div className="font-mono text-right flex flex-col">
                            <span className="text-[9px] text-slate-500 uppercase font-bold">Anomaly Score:</span>
                            <span className={`text-base font-bold ${log.isAnomaly ? "text-rose-400 font-bold text-lg" : "text-emerald-400"}`}>
                              {(log.score * 100).toFixed(0)}%
                            </span>
                          </div>

                          <div className="w-[110px] shrink-0 text-right">
                            {log.status === "blocked" ? (
                              <span className="px-2.5 py-1 text-[10px] uppercase font-bold rounded-lg border border-rose-500/35 bg-rose-500/10 text-rose-450 tracking-wider">
                                Isolated Lock
                              </span>
                            ) : log.status === "flagged" ? (
                              <span className="px-2.5 py-1 text-[10px] uppercase font-bold rounded-lg border border-amber-500/35 bg-amber-500/10 text-amber-450 tracking-wider">
                                Quarantined
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 text-[10px] uppercase font-bold rounded-lg border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 tracking-wider">
                                Trusted Session
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

            {/* Viewport E: Ingestion & Refactoring AI */}
            {isTabAuthorized("ingestion", userRole).authorized && activeTab === "ingestion" && (
              <motion.div
                key="ingestion"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#0D0E12] border border-[#1E293B] rounded-3xl p-6 shadow-xl flex flex-col gap-6"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-teal-400 uppercase font-mono">Module Epsilon</span>
                  <h2 className="text-2xl font-light tracking-tight text-white mt-1">
                    Legacy Handwritten Ingestion & OCR: <span className="font-bold italic text-teal-400">Transmuted</span>
                  </h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Transmute physical patient spreadsheets, cardboard notebooks, or handwritten logs into FHIR compliant digital data instantly via vision LLM.
                  </p>
                </div>

                {/* Interactive OCR sandbox */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  
                  {/* Ledger card selection */}
                  <div className="flex flex-col gap-4">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold font-mono">
                      1. Select a Scanned Handwritten Ledger
                    </h3>

                    <div className="space-y-2.5">
                      {LEGACY_REGISTRY_SAMPLES.map(sample => (
                        <button
                          key={sample.id}
                          onClick={() => setSelectedSampleOCR(sample)}
                          className={`w-full text-left p-3.5 rounded-2xl border transition-all flex flex-col gap-1.5 cursor-pointer ${
                            selectedSampleOCR.id === sample.id
                              ? "bg-[#0F172A] border-teal-500/40 shadow-md ring-1 ring-teal-500/10"
                              : "bg-[#0A0B0E]/60 border-[#1E293B] hover:border-slate-700"
                          }`}
                        >
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-500 font-mono font-semibold uppercase">{sample.clinic}</span>
                            <span className="text-teal-400 font-mono font-bold uppercase">{sample.date}</span>
                          </div>
                          
                          <div className="text-sm font-bold text-slate-200 font-display">{sample.title}</div>
                          
                          <p className="text-[11px] text-slate-400 line-clamp-2 italic font-serif">
                            "{sample.rawText}"
                          </p>
                        </button>
                      ))}
                    </div>

                    <div className="bg-[#0A0B0E] border border-[#1E293B] rounded-2xl p-4 flex flex-col items-center justify-center min-h-[120px] text-center gap-1 shadow-inner">
                      <span className="text-xs font-semibold text-slate-350 font-display">Or upload/drag patient clipboard image:</span>
                      <span className="text-[10px] text-slate-500 mt-1 max-w-xs leading-normal">
                        Supports PNG/JPEG scan folders containing patient admission notes.
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              setSelectedSampleOCR({
                                id: "uploaded-file",
                                clinic: "Manual Terminal Upload",
                                date: "Today",
                                title: file.name,
                                rawText: "Analyzing user-uploaded patient chart details.",
                                imageBlobMock: event.target?.result as string,
                                mimeType: file.type
                              });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="mt-3 block text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-[10px] file:font-semibold file:bg-teal-500/15 file:text-teal-450 hover:file:bg-teal-500/30 cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Processing output container */}
                  <div className="bg-[#0A0B0E] border border-[#1E293B] rounded-3xl p-5 flex flex-col justify-between min-h-[400px] shadow-inner">
                    
                    <div className="flex items-center justify-between pb-3 border-b border-[#1E293B] mb-3">
                      <span className="text-[10px] text-slate-500 font-mono uppercase font-bold">Refactored FHIR JSON Output</span>
                      <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-teal-500/10 text-teal-400 border border-teal-500/25 font-bold">
                        VITE PROXY ACTIVE
                      </span>
                    </div>

                    {ocrScannerRunning ? (
                      <div className="flex-grow flex flex-col items-center justify-center text-center p-6 bg-[#0D0E12]/80 rounded-2xl border border-[#1E293B]">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                          className="p-3 bg-teal-500/10 rounded-full text-teal-400 mb-3"
                        >
                          <RefreshCw className="h-6 w-6" />
                        </motion.div>
                        <div className="text-sm font-semibold text-slate-350 font-mono">
                          {ocrProgressDetails}
                        </div>
                        <div className="text-[11px] text-slate-500 max-w-xs mt-1.5 leading-normal">
                          Scanning image contours and refactoring unstructured Shona nomenclature to HL7 compliant observation blocks...
                        </div>
                      </div>
                    ) : pipelineFHIR ? (
                      <div className="flex-grow flex flex-col gap-3 overflow-y-auto max-h-[360px]">
                        
                        <div className="p-3 rounded-xl bg-teal-950/20 border border-teal-500/20 space-y-1 text-xs font-mono">
                          <div className="font-bold text-teal-400 flex items-center gap-1">
                            <CheckCircle className="h-4 w-4 text-teal-400" /> Structured Text Extraction:
                          </div>
                          <p className="text-slate-300 italic font-mono">{pipelineRawText}</p>
                        </div>

                        <div className="space-y-1 text-xs font-mono">
                          <div className="text-slate-500 uppercase font-bold text-[9px]">FHIR bundle data:</div>
                          <pre className="p-3 rounded-lg bg-black/45 border border-[#1E293B] text-slate-200 overflow-x-auto leading-relaxed max-h-[220px]">
                            {JSON.stringify(pipelineFHIR, null, 2)}
                          </pre>
                        </div>

                        <div className="text-[9px] text-slate-500 text-right uppercase mt-auto font-mono">
                          Parsed on: <strong className="text-slate-300">{pipelineSource}</strong>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-grow flex flex-col items-center justify-center p-6 text-center text-slate-500 bg-[#0D0E12]/50 rounded-2xl border border-dashed border-[#1E293B]">
                        <FileCode className="h-10 w-10 mb-2.5 text-slate-600" />
                        <span className="text-xs font-semibold text-slate-400">Pipeline Idle</span>
                        <p className="text-[11px] leading-normal max-w-xs mt-1 font-mono">
                          Click "Run Ingestion Pipeline" below. This converts clinical records using server-side Gemini 3.5.
                        </p>
                      </div>
                    )}

                    <button
                      onClick={runPaperOCRIngestion}
                      disabled={ocrScannerRunning}
                      className="w-full mt-4 py-2.5 bg-teal-500 hover:bg-teal-400 text-black font-bold uppercase tracking-widest text-[10px] rounded-xl transition-colors cursor-pointer text-center"
                    >
                      Run Ingestion Pipeline
                    </button>

                  </div>

                </div>

              </motion.div>
            )}

            {/* Viewport F: Vector Epidemiology */}
            {isTabAuthorized("vector", userRole).authorized && activeTab === "vector" && (
              <motion.div
                key="vector"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#0D0E12] border border-[#1E293B] rounded-3xl p-6 shadow-xl flex flex-col gap-6"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-teal-400 uppercase font-mono">Module Zeta</span>
                  <h2 className="text-2xl font-light tracking-tight text-white mt-1">
                    Epidemiological Outbreak Vector Map: <span className="font-bold italic text-teal-400">Projected</span>
                  </h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Process weather metrics and localized clinic spikes to forecast vectors ahead of seasonal changes. Generate safe synthetic cohorts with 100% data confidentiality.
                  </p>
                </div>

                {/* Visual Synchronization Warning / Healthy banner */}
                <div className={`p-4 rounded-2xl border transition-all duration-300 font-mono text-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                  minutesSinceLastSync > 15
                    ? "bg-amber-500/10 border-amber-500/20 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.05)]"
                    : "bg-emerald-500/10 border-emerald-500/20 text-emerald-450"
                }`}>
                  <div className="flex items-start gap-3">
                    {minutesSinceLastSync > 15 ? (
                      <ShieldAlert className="h-5 w-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <div className="font-bold flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                        {minutesSinceLastSync > 15 ? "CRITICAL: Synclag Threshold Exceeded" : "SECURE: Local Data Synced"}
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-0.5">
                        {minutesSinceLastSync > 15
                          ? `Local cohort metadata has not synchronized with the P2P mesh network for ${minutesSinceLastSync} minutes (Limit: 15m). Current risk calculations may rely on stale parameters.`
                          : `Local parameters are synchronized with surrounding clinics (Last sync: ${minutesSinceLastSync} minutes ago). Consensus epidemiological vector validated.`}
                      </p>
                    </div>
                  </div>
                  
                  {/* Quick-action buttons / sync simulator controls */}
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <div className="bg-black/40 border border-[#1E293B] p-2 rounded-xl flex items-center gap-2">
                      <span className="text-[10px] text-slate-500 font-bold uppercase">Simulate Lag:</span>
                      <input
                        type="range"
                        min="1"
                        max="40"
                        value={minutesSinceLastSync}
                        onChange={e => setMinutesSinceLastSync(parseInt(e.target.value))}
                        className="w-16 h-1 bg-[#0A0B0E] rounded cursor-pointer accent-teal-400"
                      />
                      <span className="text-[11px] font-bold text-slate-200 min-w-[24px] text-center">{minutesSinceLastSync}m</span>
                    </div>

                    <button
                      onClick={() => {
                        setMinutesSinceLastSync(2);
                        addLedgerEntry("P2P_VECTOR_SYNC_FORCE", "Manual synchronization override initiated in Epidemiological Corridor node.");
                      }}
                      className="px-3.5 py-2 bg-teal-500 hover:bg-teal-400 text-black font-bold uppercase tracking-widest text-[10px] rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <RefreshCw className="h-3.5 w-3.5" /> Sync Now
                    </button>
                  </div>
                </div>

                {/* Parameters sliders block */}
                <div className="bg-[#0F172A] border border-[#1E293B] rounded-3xl p-5 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-inner">
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-1.5 pb-2 border-b border-[#1E293B]">
                      <CloudRain className="h-5 w-5 text-teal-400" />
                      <h3 className="font-bold text-slate-200">Environmental Feeds Slider</h3>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5 font-mono">
                          <span className="text-slate-450">Climate Season Spikes (Mukuvisi Basin Rainfall)</span>
                          <span className="text-teal-400 font-bold">{rainSlider}% Surplus</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="200"
                          value={rainSlider}
                          onChange={e => setRainSlider(parseInt(e.target.value))}
                          className="w-full h-1 bg-[#0A0B0E] border border-[#1E293B] rounded-lg appearance-none cursor-pointer accent-teal-500"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs mb-1.5 font-mono">
                          <span className="text-slate-450">Mean Lowveld Regional Temperature</span>
                          <span className="text-teal-400 font-bold">{tempSlider}°C</span>
                        </div>
                        <input
                          type="range"
                          min="20"
                          max="42"
                          value={tempSlider}
                          onChange={e => setTempSlider(parseInt(e.target.value))}
                          className="w-full h-1 bg-[#0A0B0E] border border-[#1E293B] rounded-lg appearance-none cursor-pointer accent-teal-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Synthetic Data Generation controls */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-1.5 pb-2 border-b border-[#1E293B]">
                      <Layers className="h-5 w-5 text-teal-400" />
                      <h3 className="font-bold text-slate-200">Ethical R&D Data Synthesizer</h3>
                    </div>

                    <p className="text-xs text-slate-400 leading-normal">
                      Generate entirely synthetic clinical trial cohorts representing current regional diagnostics profiles. Safe for ministry and university studies with zero leakage.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] uppercase font-bold text-slate-500 mb-0.5 font-mono">Generated Sample Cohort</span>
                        <input
                          type="number"
                          value={syntheticPatientCount}
                          onChange={e => setSyntheticPatientCount(parseInt(e.target.value) || 100)}
                          className="bg-[#0A0B0E] border border-[#1E293B] rounded-lg p-2 text-white font-mono"
                        />
                      </div>

                      <button
                        onClick={downloadSyntheticCSV}
                        className="px-4 py-2 bg-[#0A0B0E]/60 hover:bg-[#0A0B0E]/80 text-teal-400 border border-teal-500/20 font-bold uppercase tracking-widest text-[10px] rounded-xl transition-all flex items-center justify-center gap-2 mt-auto h-9 cursor-pointer"
                      >
                        <Download className="h-4 w-4" /> Export CSV
                      </button>

                      <button
                        onClick={generatePDFReport}
                        className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-black font-bold uppercase tracking-widest text-[10px] rounded-xl transition-all flex items-center justify-center gap-2 mt-auto h-9 cursor-pointer shadow-lg shadow-teal-500/10"
                      >
                        <FileText className="h-4 w-4" /> Summary PDF
                      </button>
                    </div>
                  </div>

                </div>

                {/* Map Representation of A1/A4 highway epidemiological corridors */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
                  
                  {/* Geographic SVG map of Zimbabwe corridor */}
                  <div className="lg:col-span-3 bg-[#0A0B0E] border border-[#1E293B] rounded-3xl p-4 flex flex-col justify-between shadow-inner">
                    <div>
                      <h3 className="text-xs font-bold text-slate-300 font-mono mb-1 uppercase">
                        A1 / A4 Economic Transport Outbreak Corridor
                      </h3>
                      <p className="text-[11px] text-slate-500 font-mono">
                        Highway paths represent Harare (North) down through Beitbridge (South border). Map blinks based on calculated vectors.
                      </p>
                    </div>

                    <div className="py-6 flex items-center justify-center">
                      {/* Simple Schematic SVG Zimbabwe Corridor highway */}
                      <svg viewBox="0 0 400 450" className="w-full max-w-[280px] h-[340px]">
                        {/* Background route line connects */}
                        <path d="M200 40 L205 120 L210 180 L220 280 L225 360 L230 420" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" strokeDasharray="5,5" fill="none" />
                        
                        {outbreakCorridors.map((node, index) => {
                          const yPos = 40 + index * 75;
                          // Choose x curve representing realistic geography curve
                          const xPos = index === 0 ? 200 : index === 1 ? 190 : index === 2 ? 185 : index === 3 ? 210 : index === 4 ? 220 : 255;
                          
                          // Risk high triggers orange/red mapping
                          const riskValue = Math.max(node.malariaRisk, node.waterborneRisk);
                          const bubbleColor = riskValue > 0.75 ? "#f43f5e" : riskValue > 0.45 ? "#f59e0b" : "#10b981";
                          
                          return (
                            <g key={node.id} className="cursor-pointer group">
                              <circle cx={xPos} cy={yPos} r="4" fill="#1E293B" />
                              
                              {/* Pulsing indicator */}
                              <circle cx={xPos} cy={yPos} r="10" fill={bubbleColor} className="animate-ping opacity-25" />
                              <circle cx={xPos} cy={yPos} r="7" fill={bubbleColor} />
                              
                              <text x={xPos + 14} y={yPos + 4} fill="#e2e8f0" fontSize="10" fontWeight="bold" className="font-mono group-hover:fill-teal-400 transition-colors">
                                {node.name.split(" ")[0]}
                              </text>
                              
                              <title>
                                {node.name}: Malaria risk {node.malariaRisk}, Water risk {node.waterborneRisk}
                              </title>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#0F172A] border border-[#1E293B] p-2 rounded-xl text-[10px] font-mono text-slate-400 gap-1 sm:gap-0">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Low Outbreak Risk &lt;40%</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Moderate Outbreak Risk 40-75%</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500"></span> Extreme Outbreak Risk &gt;75%</span>
                    </div>
                  </div>

                  {/* List of nodes details */}
                  <div className="lg:col-span-2 space-y-3 max-h-[460px] overflow-y-auto pr-1">
                    {outbreakCorridors.map(node => {
                      const maxRisk = Math.max(node.malariaRisk, node.waterborneRisk);
                      const riskTitle = maxRisk > 0.75 ? "EXTREME VECTOR RISK" : maxRisk > 0.45 ? "MODERATE RISK" : "STEADY CORE STATUS";
                      
                      return (
                        <div key={node.id} className="p-3.5 bg-[#0F172A] border border-[#1E293B] rounded-2xl flex flex-col gap-2 shadow-inner">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="font-bold text-xs text-white font-display">{node.name}</div>
                              <span className="text-[10px] text-slate-500 font-mono">Clinic Count: {node.clinicNodes.join(", ")}</span>
                            </div>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold border ${
                              maxRisk > 0.75 ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : maxRisk > 0.45 ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            }`}>
                              {riskTitle}
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-450 leading-normal">
                            {node.vulnerabilityMsg}
                          </p>

                          <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono mt-1 pt-2 border-t border-[#1E293B]">
                            <div>
                              <div className="text-slate-500 text-[9px] uppercase font-bold mb-0.5">Malaria Index</div>
                              <span className="text-red-400 font-bold">{(node.malariaRisk * 100).toFixed(0)}%</span>
                            </div>
                            <div>
                              <div className="text-slate-500 text-[9px] uppercase font-bold mb-0.5">Cholera Index</div>
                              <span className="text-cyan-400 font-bold">{(node.waterborneRisk * 100).toFixed(0)}%</span>
                            </div>
                            <div>
                              <div className="text-slate-500 text-[9px] uppercase font-bold mb-0.5">Active Cases</div>
                              <span className="text-slate-200 font-bold">{node.activeCases}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </section>

      </main>

      {/* Sovereign Foot */}
      <footer className="border-t border-[#1E293B] bg-[#0F172A] text-slate-400 text-xs py-5 px-6 shrink-0 mt-auto shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-teal-400" />
            <span>Panacea-OS Sovereign Health Bedrock • Made with resiliency, cryptographic decentralization and privacy first.</span>
          </div>
          <div className="font-mono text-[10px] text-slate-500">
            © 2026 Sovereign Networks Group ZW • System Active Node #{nodeAddress}
          </div>
        </div>
      </footer>

    </div>
  );
}
