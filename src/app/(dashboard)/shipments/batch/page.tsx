"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, FileSpreadsheet, CheckCircle2, AlertCircle, Download, X } from "lucide-react";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useAppStore } from "@/context/AppStore";
import { partners, calculatePrice } from "@/lib/mock-data";

interface ParsedRow {
  row: number;
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  origin: string;
  destination: string;
  weight: string;
  description: string;
  valid: boolean;
  error?: string;
}

const sampleCSV = `sender_name,sender_phone,sender_address,receiver_name,receiver_phone,receiver_address,origin,destination,weight_kg,description
Chioma Okafor,+234812345678,12 Allen Ave Ikeja,Emeka Nwankwo,+234803456789,45 Aminu Kano Wuse II,Lagos,Abuja,5.2,Laptop
Aisha Mohammed,+234805678901,8 Herbert Macaulay Yaba,Bola Adeyemi,+234811234567,22 Dugbe Road,Lagos,Ibadan,1.8,Documents
Tunde Bakare,+234808901234,5 Adeola Odeku VI,Grace Eze,+234702345678,15 New Haven Road,Lagos,Enugu,12.5,Printer`;

export default function BatchUploadPage() {
  const { addShipments } = useAppStore();
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ParsedRow[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const parseCSV = useCallback((text: string) => {
    const lines = text.trim().split("\n");
    if (lines.length < 2) return;

    const rows: ParsedRow[] = lines.slice(1).map((line, i) => {
      const cols = line.split(",").map((c) => c.trim());
      const hasRequired = cols[0] && cols[3] && cols[6] && cols[7] && cols[8];
      return {
        row: i + 2,
        senderName: cols[0] || "",
        senderPhone: cols[1] || "",
        senderAddress: cols[2] || "",
        receiverName: cols[3] || "",
        receiverPhone: cols[4] || "",
        receiverAddress: cols[5] || "",
        origin: cols[6] || "",
        destination: cols[7] || "",
        weight: cols[8] || "",
        description: cols[9] || "",
        valid: !!hasRequired,
        error: hasRequired ? undefined : "Missing required fields",
      };
    });

    setParsedData(rows);
  }, []);

  const handleFile = useCallback(
    (f: File) => {
      setFile(f);
      setUploaded(false);
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        parseCSV(text);
      };
      reader.readAsText(f);
    },
    [parseCSV]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    },
    [handleFile]
  );

  const downloadTemplate = () => {
    const blob = new Blob([sampleCSV], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "benediction-batch-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const validCount = parsedData.filter((r) => r.valid).length;
  const invalidCount = parsedData.filter((r) => !r.valid).length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/shipments" className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">Batch Upload</h1>
          <p className="mt-1 text-sm text-foreground-muted">Ship 100+ packages at once via CSV upload</p>
        </div>
      </div>

      {/* Template Download */}
      <Card>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <CardTitle>CSV Template</CardTitle>
            <CardDescription>Download our template to get started. Fill in your shipment data and upload.</CardDescription>
          </div>
          <Button variant="secondary" size="sm" onClick={downloadTemplate}>
            <Download className="h-4 w-4" /> Download Template
          </Button>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-background-secondary p-3">
          <code className="text-xs text-foreground-muted">
            sender_name, sender_phone, sender_address, receiver_name, receiver_phone, receiver_address, origin, destination, weight_kg, description
          </code>
        </div>
      </Card>

      {/* Upload Area */}
      <Card>
        <CardTitle>Upload CSV File</CardTitle>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-12 transition-colors ${
            dragActive ? "border-primary-500 bg-primary-50" : "border-border hover:border-primary-300"
          }`}
        >
          <Upload className={`h-10 w-10 ${dragActive ? "text-primary-500" : "text-foreground-muted"}`} />
          <p className="mt-3 text-sm font-medium text-foreground">
            {file ? file.name : "Drag & drop your CSV file here"}
          </p>
          <p className="mt-1 text-xs text-foreground-muted">or click to browse</p>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="absolute inset-0 cursor-pointer opacity-0"
            style={{ position: "relative" }}
          />
          {file && (
            <button onClick={() => { setFile(null); setParsedData([]); setUploaded(false); }} className="mt-3 flex items-center gap-1 text-xs text-error hover:underline">
              <X className="h-3 w-3" /> Remove file
            </button>
          )}
        </div>
      </Card>

      {/* Parsed Results */}
      {parsedData.length > 0 && (
        <>
          {/* Summary */}
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="h-8 w-8 text-primary-500" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{parsedData.length}</p>
                  <p className="text-xs text-foreground-muted">Total Rows</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 text-green-500" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{validCount}</p>
                  <p className="text-xs text-foreground-muted">Valid</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-3">
                <AlertCircle className="h-8 w-8 text-red-500" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{invalidCount}</p>
                  <p className="text-xs text-foreground-muted">Errors</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Preview Table */}
          <Card padding="none">
            <div className="border-b border-border px-6 py-4">
              <CardTitle>Preview</CardTitle>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-background-secondary text-left">
                    <th className="px-6 py-3 font-medium text-foreground-muted">Row</th>
                    <th className="px-6 py-3 font-medium text-foreground-muted">Sender</th>
                    <th className="px-6 py-3 font-medium text-foreground-muted">Receiver</th>
                    <th className="px-6 py-3 font-medium text-foreground-muted">Route</th>
                    <th className="px-6 py-3 font-medium text-foreground-muted">Weight</th>
                    <th className="px-6 py-3 font-medium text-foreground-muted">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {parsedData.map((r) => (
                    <tr key={r.row} className={r.valid ? "" : "bg-error-light/30"}>
                      <td className="px-6 py-3 text-foreground-muted">{r.row}</td>
                      <td className="px-6 py-3 text-foreground">{r.senderName}</td>
                      <td className="px-6 py-3 text-foreground">{r.receiverName}</td>
                      <td className="px-6 py-3 text-foreground">{r.origin} → {r.destination}</td>
                      <td className="px-6 py-3 text-foreground">{r.weight} kg</td>
                      <td className="px-6 py-3">
                        {r.valid ? (
                          <Badge variant="success">Valid</Badge>
                        ) : (
                          <Badge variant="error">{r.error}</Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Actions */}
          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => { setFile(null); setParsedData([]); setUploaded(false); }}>
              Cancel
            </Button>
            {!uploaded ? (
              <Button
                size="lg"
                disabled={validCount === 0}
                onClick={async () => {
                  const validRows = parsedData.filter((r) => r.valid);
                  const payloads = validRows.map((r) => {
                    const weight = parseFloat(r.weight) || 1;
                    const partner = partners.find(
                      (p) => p.coverage.includes(r.origin) && p.coverage.includes(r.destination)
                    );
                    const partnerId = partner?.id ?? partners[0].id;
                    const partnerName = partner?.name ?? partners[0].name;
                    const price = calculatePrice(partnerId, r.origin, r.destination, weight, false, 0);
                    const cost = price?.total ?? 2000;
                    const insurance = 0;
                    return {
                      status: "pending" as const,
                      senderName: r.senderName,
                      senderPhone: r.senderPhone || "+234 000 000 0000",
                      senderAddress: r.senderAddress || r.origin,
                      receiverName: r.receiverName,
                      receiverPhone: r.receiverPhone || "+234 000 000 0000",
                      receiverAddress: r.receiverAddress || r.destination,
                      origin: r.origin,
                      destination: r.destination,
                      partnerId,
                      partnerName,
                      weight,
                      description: r.description || "Package",
                      cost,
                      insurance,
                    };
                  });
                  await addShipments(payloads);
                  setUploaded(true);
                }}
              >
                Ship {validCount} Packages
              </Button>
            ) : (
              <div className="flex items-center gap-2 rounded-full bg-success-light px-6 py-3 text-sm font-semibold text-green-700">
                <CheckCircle2 className="h-5 w-5" /> {validCount} shipments created!
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
