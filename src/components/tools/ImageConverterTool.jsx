"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const OUTPUT_FORMATS = [
  { mime: "image/jpeg", label: "JPG", ext: "jpg", description: "Photos & compatibility", lossy: true, alpha: false },
  { mime: "image/png", label: "PNG", ext: "png", description: "Sharp graphics & transparency", lossy: false, alpha: true },
  { mime: "image/webp", label: "WebP", ext: "webp", description: "Smaller files for the web", lossy: true, alpha: true },
  { mime: "image/svg+xml", label: "SVG", ext: "svg", description: "Scalable wrapper", lossy: false, alpha: true },
];

const MAX_FILE_SIZE = 50 * 1024 * 1024;
const formatBytes = (bytes = 0) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
};

const loadImage = (src) => new Promise((resolve, reject) => {
  const image = new window.Image();
  image.onload = () => resolve(image);
  image.onerror = () => reject(new Error("This image could not be decoded by your browser."));
  image.src = src;
});

const canvasToBlob = (canvas, mime, quality) => new Promise((resolve) => {
  canvas.toBlob(resolve, mime, quality);
});

const blobToDataUrl = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = reject;
  reader.readAsDataURL(blob);
});

export default function ImageConverterTool() {
  const inputRef = useRef(null);
  const sourceUrlRef = useRef(null);
  const resultUrlRef = useRef(null);
  const [source, setSource] = useState(null);
  const [result, setResult] = useState(null);
  const [outputMime, setOutputMime] = useState("image/webp");
  const [quality, setQuality] = useState(85);
  const [maxDimension, setMaxDimension] = useState(0);
  const [background, setBackground] = useState("#ffffff");
  const [processing, setProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const selectedFormat = OUTPUT_FORMATS.find((format) => format.mime === outputMime);

  async function selectFile(file) {
    setError("");
    setNotice("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError("The selected image is larger than 50 MB. Choose a smaller file.");
      return;
    }

    const url = URL.createObjectURL(file);
    try {
      const image = await loadImage(url);
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
      sourceUrlRef.current = url;
      resultUrlRef.current = null;
      setSource({ file, url, width: image.naturalWidth, height: image.naturalHeight });
      setResult(null);
      setOutputMime(file.type === "image/png" ? "image/webp" : "image/png");
    } catch (fileError) {
      URL.revokeObjectURL(url);
      setError(fileError.message);
    }
  }

  useEffect(() => {
    if (!source) return;
    let cancelled = false;

    const conversionTimer = setTimeout(async () => {
      setProcessing(true);
      setError("");
      setNotice("");

      try {
        const image = await loadImage(source.url);
        const scale = maxDimension > 0
          ? Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight))
          : 1;
        const width = Math.max(1, Math.round(image.naturalWidth * scale));
        const height = Math.max(1, Math.round(image.naturalHeight * scale));
        let blob;

        if (outputMime === "image/svg+xml") {
          const dataUrl = await blobToDataUrl(source.file);
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><image href="${dataUrl}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet"/></svg>`;
          blob = new Blob([svg], { type: outputMime });
        } else {
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext("2d", { alpha: selectedFormat.alpha });
          if (!selectedFormat.alpha) {
            context.fillStyle = background;
            context.fillRect(0, 0, width, height);
          }
          context.drawImage(image, 0, 0, width, height);
          blob = await canvasToBlob(canvas, outputMime, quality / 100);
          if (!blob || blob.type !== outputMime) {
            throw new Error(`${selectedFormat.label} export is not supported by this browser. Try PNG or WebP instead.`);
          }
        }

        if (cancelled) return;
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        const url = URL.createObjectURL(blob);
        resultUrlRef.current = url;
        setResult({ blob, url, width, height });
      } catch (conversionError) {
        if (!cancelled) {
          if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
          resultUrlRef.current = null;
          setResult(null);
          setError(conversionError.message || "The image could not be converted.");
        }
      } finally {
        if (!cancelled) setProcessing(false);
      }
    }, 220);

    return () => {
      cancelled = true;
      clearTimeout(conversionTimer);
    };
  }, [source, outputMime, quality, maxDimension, background, selectedFormat]);

  useEffect(() => () => {
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
  }, []);

  function clearImage() {
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    sourceUrlRef.current = null;
    resultUrlRef.current = null;
    setSource(null);
    setResult(null);
    setError("");
    setNotice("");
    if (inputRef.current) inputRef.current.value = "";
  }

  function downloadResult() {
    if (!result) return;
    const baseName = source.file.name.replace(/\.[^.]+$/, "") || "converted-image";
    const anchor = document.createElement("a");
    anchor.href = result.url;
    anchor.download = `${baseName}.${selectedFormat.ext}`;
    anchor.click();
    setNotice("Download started.");
  }

  async function copyImage() {
    if (!result) return;
    try {
      const image = await loadImage(result.url);
      const canvas = document.createElement("canvas");
      canvas.width = result.width;
      canvas.height = result.height;
      canvas.getContext("2d").drawImage(image, 0, 0);
      const png = await canvasToBlob(canvas, "image/png", 1);
      await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
      setNotice("Image copied to clipboard.");
    } catch {
      setError("Image copying is not supported here. Download the file instead.");
    }
  }

  const savings = source && result
    ? Math.round(((source.file.size - result.blob.size) / source.file.size) * 100)
    : 0;

  return (
    <main id="main-content" className="converter-page">
      <header className="converter-header">
        <Link href="/image-converter" className="converter-back"><span aria-hidden="true">←</span> Image Converter guide</Link>
        <div className="converter-brand"><span aria-hidden="true">◇</span><div><h1>Image Converter</h1><p>Private, local image processing</p></div></div>
        <span className="converter-private"><i aria-hidden="true" /> Files never leave your browser</span>
      </header>

      <div className="converter-shell">
        <section className="converter-intro">
          <div><span>Free browser tool</span><h2>Convert an image in seconds</h2><p>Upload once, choose the result you need, and download. Changes update automatically.</p></div>
          <ol aria-label="Conversion steps"><li className={source ? "complete" : "active"}><span>1</span>Upload</li><li className={source && !result ? "active" : result ? "complete" : ""}><span>2</span>Customize</li><li className={result ? "active" : ""}><span>3</span>Download</li></ol>
        </section>

        {!source ? (
          <section
            className={`converter-dropzone ${dragActive ? "dragging" : ""}`}
            onDragEnter={(event) => { event.preventDefault(); setDragActive(true); }}
            onDragOver={(event) => event.preventDefault()}
            onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDragActive(false); }}
            onDrop={(event) => { event.preventDefault(); setDragActive(false); selectFile(event.dataTransfer.files?.[0]); }}
            onClick={() => inputRef.current?.click()}
          >
            <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml" onChange={(event) => selectFile(event.target.files?.[0])} hidden />
            <span className="converter-dropzone__icon" aria-hidden="true">↑</span>
            <h2>Drop your image here</h2>
            <p>or click to browse from your device</p>
            <button type="button">Choose image</button>
            <small>JPG, PNG, WebP, AVIF or SVG · maximum 50 MB</small>
          </section>
        ) : (
          <div className="converter-workspace">
            <section className="converter-settings">
              <div className="converter-panel-heading"><div><span>01</span><h2>Choose output format</h2></div><button type="button" onClick={clearImage}>Start over</button></div>
              <div className="converter-format-grid">
                {OUTPUT_FORMATS.map((format) => <button key={format.mime} type="button" onClick={() => setOutputMime(format.mime)} className={outputMime === format.mime ? "selected" : ""}><strong>{format.label}</strong><span>{format.description}</span><i aria-hidden="true">{outputMime === format.mime ? "✓" : ""}</i></button>)}
              </div>

              <div className="converter-options">
                <div className="converter-panel-heading"><div><span>02</span><h2>Fine-tune the result</h2></div></div>
                {selectedFormat.lossy && <label className="converter-range"><div><span>Quality</span><strong>{quality}%</strong></div><input type="range" min="20" max="100" value={quality} onChange={(event) => setQuality(Number(event.target.value))} /><small>Higher quality creates a larger file.</small></label>}
                <fieldset><legend>Maximum dimension</legend><div className="converter-presets">{[{ label: "Original", value: 0 }, { label: "2048 px", value: 2048 }, { label: "1200 px", value: 1200 }, { label: "800 px", value: 800 }].map((preset) => <button type="button" key={preset.value} onClick={() => setMaxDimension(preset.value)} className={maxDimension === preset.value ? "selected" : ""}>{preset.label}</button>)}</div><small>Smaller images usually download faster and take less space.</small></fieldset>
                {!selectedFormat.alpha && <label className="converter-background"><span>Transparent-area color</span><div><input type="color" value={background} onChange={(event) => setBackground(event.target.value)} /><code>{background}</code></div><small>JPG cannot store transparency, so transparent pixels use this color.</small></label>}
              </div>
            </section>

            <section className="converter-preview-panel">
              <div className="converter-panel-heading"><div><span>03</span><h2>Preview and download</h2></div>{processing && <em><i /> Converting</em>}</div>
              <div className="converter-comparison">
                <figure><figcaption><span>Original</span><b>{source.file.type.split("/")[1]?.toUpperCase()} · {formatBytes(source.file.size)}</b></figcaption><div><Image src={source.url} alt="Original image preview" width={source.width} height={source.height} unoptimized /></div><p>{source.width} × {source.height} px</p></figure>
                <figure className={processing ? "processing" : ""}><figcaption><span>Converted</span><b>{selectedFormat.label}{result ? ` · ${formatBytes(result.blob.size)}` : ""}</b></figcaption><div>{result ? <Image src={result.url} alt={`Converted ${selectedFormat.label} preview`} width={result.width} height={result.height} unoptimized /> : <span className="converter-loader" />}</div><p>{result ? `${result.width} × ${result.height} px` : "Preparing preview…"}</p></figure>
              </div>

              {result && <div className="converter-summary"><div><span>Output size</span><strong>{formatBytes(result.blob.size)}</strong></div><div><span>Size change</span><strong className={savings >= 0 ? "positive" : ""}>{savings >= 0 ? `${savings}% smaller` : `${Math.abs(savings)}% larger`}</strong></div><div><span>Format</span><strong>{selectedFormat.label}</strong></div></div>}
              <div className="converter-actions"><button type="button" className="primary" onClick={downloadResult} disabled={!result || processing}><span aria-hidden="true">↓</span> Download {selectedFormat.label}</button><button type="button" onClick={copyImage} disabled={!result || processing}>Copy image</button></div>
              <p className="converter-safety"><span aria-hidden="true">◉</span> Conversion happens on this device. Nothing is uploaded to Sub4Sub Plus Tools.</p>
            </section>
          </div>
        )}

        <div className="converter-messages" aria-live="polite">{error && <p className="error">{error}</p>}{notice && <p className="success">{notice}</p>}</div>
      </div>
    </main>
  );
}
