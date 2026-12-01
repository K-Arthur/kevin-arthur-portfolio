#!/usr/bin/env node
/**
 * Generate the resume PDF for static export
 * This script runs during build to create public/resume.pdf from
 * content/resume.json, so the downloadable resume always matches the
 * source content and never drifts from a hand-uploaded file.
 */

const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

const PAGE = { width: 612, height: 792 }; // US Letter, in points
const MARGIN = 48;
const CONTENT_WIDTH = PAGE.width - MARGIN * 2;
const BOTTOM = PAGE.height - MARGIN;

const INK = [17, 24, 39];
const ACCENT = [17, 82, 212]; // matches the checklist PDF's link blue
const MUTED = [75, 85, 99];

function generateResumePDF() {
  const sourcePath = path.join(process.cwd(), 'content', 'resume.json');
  const resume = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));

  const doc = new jsPDF({ unit: 'pt', format: 'letter', orientation: 'portrait' });
  doc.setProperties({
    title: `${resume.name} - Resume`,
    author: resume.name,
    subject: resume.headline,
  });

  let y = MARGIN;

  const newPageIfNeeded = (space) => {
    if (y + space > BOTTOM) {
      doc.addPage();
      y = MARGIN;
    }
  };

  const writeLines = (lines, lineHeight) => {
    lines.forEach((line) => {
      newPageIfNeeded(lineHeight);
      doc.text(line, MARGIN, y);
      y += lineHeight;
    });
  };

  const paragraph = (text, { size = 9.8, height = 13.6, color = INK, indent = 0 } = {}) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - indent);
    lines.forEach((line) => {
      newPageIfNeeded(height);
      doc.text(line, MARGIN + indent, y);
      y += height;
    });
  };

  const bullet = (text) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(...INK);
    const indent = 12;
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - indent);
    lines.forEach((line, i) => {
      newPageIfNeeded(13.6);
      if (i === 0) doc.text('•', MARGIN, y);
      doc.text(line, MARGIN + indent, y);
      y += 13.6;
    });
  };

  const section = (title) => {
    y += 8;
    newPageIfNeeded(30);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...ACCENT);
    doc.text(title.toUpperCase(), MARGIN, y);
    y += 5;
    doc.setDrawColor(...ACCENT);
    doc.setLineWidth(0.75);
    doc.line(MARGIN, y, MARGIN + CONTENT_WIDTH, y);
    y += 14;
  };

  const roleBlock = (entry) => {
    newPageIfNeeded(28);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.6);
    doc.setTextColor(...INK);
    doc.text(entry.role, MARGIN, y);
    y += 13;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(...MUTED);
    doc.text(entry.meta, MARGIN, y);
    y += 14.5;
    if (entry.intro) {
      paragraph(entry.intro);
      y += 2;
    }
    (entry.bullets || []).forEach(bullet);
    y += 7;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...INK);
  doc.text(resume.name, MARGIN, y);
  y += 20;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...ACCENT);
  writeLines(doc.splitTextToSize(resume.headline, CONTENT_WIDTH), 14);
  y += 2;

  doc.setFontSize(9);
  doc.setTextColor(...MUTED);
  writeLines(doc.splitTextToSize(resume.contact.join(' | '), CONTENT_WIDTH), 12.5);

  section('Summary');
  paragraph(resume.summary);

  section('Skills');
  resume.skills.forEach(({ label, text }) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(...INK);
    const labelText = `${label}: `;
    const labelWidth = doc.getTextWidth(labelText);
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - labelWidth);
    lines.forEach((line, i) => {
      newPageIfNeeded(13.6);
      if (i === 0) doc.text(labelText, MARGIN, y);
      doc.setFont('helvetica', 'normal');
      doc.text(line, MARGIN + (i === 0 ? labelWidth : 0), y);
      doc.setFont('helvetica', 'bold');
      y += 13.6;
    });
  });

  section('Experience');
  resume.experience.forEach(roleBlock);

  section('Selected Projects');
  resume.projects.forEach(roleBlock);

  section('Earlier Experience');
  paragraph(resume.earlierExperience);

  section('Education');
  resume.education.forEach((entry) => {
    newPageIfNeeded(28);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.6);
    doc.setTextColor(...INK);
    doc.text(entry.role, MARGIN, y);
    y += 13;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(...MUTED);
    doc.text(entry.meta, MARGIN, y);
    y += 16;
  });

  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const pdfPath = path.join(publicDir, 'resume.pdf');
  fs.writeFileSync(pdfPath, Buffer.from(doc.output('arraybuffer')));
  console.log('✓ Generated resume PDF:', pdfPath);
}

generateResumePDF();
