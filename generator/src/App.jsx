import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import { useReactToPrint } from "react-to-print";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

const App = () => {
  const [heading, setHeading] = useState("");
  const [content, setContent] = useState("");
  const pdfRef =React.useRef(null);

  const handlePDF = async() => {
    const pdfpage = pdfRef.current;
    if(!pdfpage){
      return;
    }
    const canvas = await html2canvas(pdfpage);
    const data = canvas.toDataURL("image/png");

    const doc = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: "a4"
    });

    const imageProperties = doc.getImageProperties(data);
    const PdfWidth = doc.internal.pageSize.getWidth();
    const PdfHeight = (imageProperties.height*PdfWidth)/imageProperties.width;

    doc.addImage(data,'PNG',0,0,PdfWidth,PdfHeight);
    doc.save("examplepdf.pdf");
  }

  

  return (
    <div className="page">
      <h1 className="heading">PDF Generator</h1>

      <div className="content-section">
        <div className="writing-place">
          <div className="heading-input-section">
            <label className="input-label">Enter Heading:</label>
            <input
              type="text"
              className="input-tag"
              onChange={(e) => setHeading(e.target.value)}
            />
          </div>

          <div className="content-input-section">
            <label className="input-label">Enter Content:</label>
            <textarea
              rows={7}
              className="content-input"
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <button className="download-button" onClick={handlePDF}>
            Generate PDF
          </button>
        </div>

        <div className="preview-section" ref={pdfRef}>
          <h1 className="content-heading">{heading}</h1>
          <p className="paragraph-content">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default App;
