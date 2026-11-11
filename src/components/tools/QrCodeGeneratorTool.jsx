"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

const TYPES = [
  { id: "url", label: "URL", icon: "↗" },
  { id: "text", label: "Text", icon: "T" },
  { id: "wifi", label: "Wi-Fi", icon: "⌁" },
  { id: "contact", label: "Contact", icon: "+" },
];

const escapeQrValue = (value = "") =>
  value.replace(/([\\;,:"])/g, "\\$1").replace(/\n/g, "\\n");

function buildPayload(type, values) {
  if (type === "text") return values.text.trim();
  if (type === "wifi") {
    return `WIFI:T:${values.security};S:${escapeQrValue(values.ssid)};P:${escapeQrValue(values.password)};H:${values.hidden};;`;
  }
  if (type === "contact") {
    return [
      "BEGIN:VCARD", "VERSION:3.0",
      `FN:${escapeQrValue(values.name)}`,
      values.phone && `TEL:${escapeQrValue(values.phone)}`,
      values.email && `EMAIL:${escapeQrValue(values.email)}`,
      values.company && `ORG:${escapeQrValue(values.company)}`,
      "END:VCARD",
    ].filter(Boolean).join("\n");
  }

  const url = values.url.trim();
  if (!url) return "";
  return /^(https?:\/\/|mailto:|tel:)/i.test(url) ? url : `https://${url}`;
}

export default function QrCodeGeneratorTool() {
  const [type, setType] = useState("url");
  const [values, setValues] = useState({
    url: "https://www.dailylifetools.in",
    text: "Your text goes here",
    ssid: "", password: "", security: "WPA", hidden: false,
    name: "", phone: "", email: "", company: "",
  });
  const [dark, setDark] = useState("#101413");
  const [light, setLight] = useState("#ffffff");
  const [size, setSize] = useState(1024);
  const [errorLevel, setErrorLevel] = useState("M");
  const [pngUrl, setPngUrl] = useState("");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const payload = useMemo(() => buildPayload(type, values), [type, values]);

  useEffect(() => {
    if (!payload) {
      const clearTimer = setTimeout(() => {
        setPngUrl(""); setSvg(""); setError("");
      }, 0);
      return () => clearTimeout(clearTimer);
    }

    const generateTimer = setTimeout(async () => {
      try {
        const options = {
          width: size,
          margin: 4,
          errorCorrectionLevel: errorLevel,
          color: { dark, light },
        };
        const [nextPng, nextSvg] = await Promise.all([
          QRCode.toDataURL(payload, options),
          QRCode.toString(payload, { ...options, type: "svg" }),
        ]);
        setPngUrl(nextPng);
        setSvg(nextSvg);
        setError("");
      } catch (generationError) {
        setError(generationError.message || "This content is too long for a QR code.");
        setPngUrl(""); setSvg("");
      }
    }, 120);

    return () => clearTimeout(generateTimer);
  }, [payload, dark, light, size, errorLevel]);

  const update = (field, value) => setValues((current) => ({ ...current, [field]: value }));

  function download(content, mimeType, extension) {
    if (!content) return;
    const href = extension === "png"
      ? content
      : URL.createObjectURL(new Blob([content], { type: mimeType }));
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = `daily-life-tools-qr-code.${extension}`;
    anchor.click();
    if (extension !== "png") URL.revokeObjectURL(href);
  }

  async function copyPayload() {
    if (!payload) return;
    await navigator.clipboard.writeText(payload);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <main id="main-content" className="qr-page">
      <header className="qr-header">
        <Link href="/" className="brand"><span className="brand__mark" aria-hidden="true">D</span><span>Daily Life Tools</span></Link>
        <span>Private • Static • No expiration</span>
      </header>

      <section className="qr-hero">
        <p className="section-label">Free browser tool</p>
        <h1>QR Code Generator</h1>
        <p>Create a permanent static QR code locally in your browser. No account, redirect link, tracking, or surprise expiration.</p>
      </section>

      <section className="qr-workspace" aria-label="QR code generator">
        <div className="qr-controls">
          <div className="qr-type-tabs" role="tablist" aria-label="QR code content type">
            {TYPES.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={type === item.id} onClick={() => setType(item.id)} className={type === item.id ? "active" : ""}>
                <span aria-hidden="true">{item.icon}</span>{item.label}
              </button>
            ))}
          </div>

          <div className="qr-fields">
            {type === "url" && <label>Website URL<input type="url" value={values.url} onChange={(e) => update("url", e.target.value)} placeholder="https://example.com" /></label>}
            {type === "text" && <label>Text or message<textarea rows="6" value={values.text} onChange={(e) => update("text", e.target.value)} placeholder="Enter the text to encode" /></label>}
            {type === "wifi" && <>
              <label>Network name (SSID)<input value={values.ssid} onChange={(e) => update("ssid", e.target.value)} placeholder="Your Wi-Fi name" /></label>
              <div className="qr-field-row"><label>Security<select value={values.security} onChange={(e) => update("security", e.target.value)}><option value="WPA">WPA/WPA2</option><option value="WEP">WEP</option><option value="nopass">No password</option></select></label><label>Password<input type="password" value={values.password} onChange={(e) => update("password", e.target.value)} disabled={values.security === "nopass"} /></label></div>
              <label className="qr-checkbox"><input type="checkbox" checked={values.hidden} onChange={(e) => update("hidden", e.target.checked)} /> Hidden network</label>
            </>}
            {type === "contact" && <>
              <div className="qr-field-row"><label>Full name<input value={values.name} onChange={(e) => update("name", e.target.value)} placeholder="Aarav Sharma" /></label><label>Company<input value={values.company} onChange={(e) => update("company", e.target.value)} placeholder="Company name" /></label></div>
              <div className="qr-field-row"><label>Phone<input type="tel" value={values.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+91 98765 43210" /></label><label>Email<input type="email" value={values.email} onChange={(e) => update("email", e.target.value)} placeholder="name@example.com" /></label></div>
            </>}
          </div>

          <div className="qr-customize">
            <h2>Customize</h2>
            <div className="qr-custom-grid">
              <label>Foreground<div className="qr-color"><input type="color" value={dark} onChange={(e) => setDark(e.target.value)} /><span>{dark}</span></div></label>
              <label>Background<div className="qr-color"><input type="color" value={light} onChange={(e) => setLight(e.target.value)} /><span>{light}</span></div></label>
              <label>Image size<select value={size} onChange={(e) => setSize(Number(e.target.value))}><option value="512">512 px</option><option value="1024">1024 px</option><option value="2048">2048 px</option></select></label>
              <label>Error correction<select value={errorLevel} onChange={(e) => setErrorLevel(e.target.value)}><option value="L">Low</option><option value="M">Medium</option><option value="Q">Quartile</option><option value="H">High</option></select></label>
            </div>
          </div>
        </div>

        <aside className="qr-preview" aria-live="polite">
          <div className="qr-preview__heading"><div><span>Live preview</span><p>Updates automatically</p></div><button type="button" onClick={copyPayload} disabled={!payload}>{copied ? "Copied" : "Copy content"}</button></div>
          <div className="qr-canvas">
            {pngUrl ? <Image src={pngUrl} alt="Generated QR code preview" width={320} height={320} unoptimized priority /> : <p>Add content to generate a QR code.</p>}
          </div>
          {error && <p className="qr-error" role="alert">{error}</p>}
          <div className="qr-downloads"><button type="button" onClick={() => download(pngUrl, "image/png", "png")} disabled={!pngUrl}>Download PNG</button><button type="button" onClick={() => download(svg, "image/svg+xml", "svg")} disabled={!svg}>Download SVG</button></div>
          <p className="qr-note"><span aria-hidden="true">✓</span> This static code stores your content directly. It will not expire as long as the encoded destination remains available.</p>
        </aside>
      </section>
    </main>
  );
}
