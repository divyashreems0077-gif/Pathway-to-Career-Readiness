import { jsPDF } from 'jspdf';
import { PROFILE } from '../data/profile';
import { EDUCATION } from '../data/education';
import { SKILL_CATEGORIES } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { CERTIFICATIONS } from '../data/certifications';

export function downloadResumePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  let y = 18;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(12);
    y += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(67, 56, 202); // Indigo accent
    doc.text(title.toUpperCase(), marginX, y);
    y += 1.8;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5;
  };

  // Header: Name & Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(PROFILE.fullName, marginX, y);
  y += 6.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(67, 56, 202);
  doc.text(PROFILE.professionalTitle, marginX, y);
  y += 5.5;

  // Contact Row
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(71, 85, 105);
  const contactLine = `Phone: ${PROFILE.contact.phone}   |   Email: ${PROFILE.contact.email}`;
  doc.text(contactLine, marginX, y);
  y += 4.5;

  const linksLine = `GitHub: ${PROFILE.contact.githubUrl}   |   LinkedIn: ${PROFILE.contact.linkedinUrl}`;
  const wrappedLinks = doc.splitTextToSize(linksLine, contentWidth);
  doc.text(wrappedLinks, marginX, y);
  y += wrappedLinks.length * 4.2 + 1;

  // Summary
  drawSectionHeading('Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.6);
  doc.setTextColor(51, 65, 85);
  const summaryLines = doc.splitTextToSize(PROFILE.introduction, contentWidth);
  ensureSpace(summaryLines.length * 4.4);
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 4.4 + 2;

  // Education
  drawSectionHeading('Education');
  EDUCATION.forEach((edu) => {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(edu.institution, marginX, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(67, 56, 202);
    doc.text(edu.statusOrScoreValue, pageWidth - marginX, y, { align: 'right' });
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.3);
    doc.setTextColor(51, 65, 85);
    const degreeText = edu.specialization
      ? `${edu.degree} — ${edu.specialization}`
      : edu.degree;
    doc.text(degreeText, marginX, y);

    doc.setFontSize(8.8);
    doc.setTextColor(100, 116, 139);
    doc.text(edu.period, pageWidth - marginX, y, { align: 'right' });
    y += 5.5;
  });

  // Technical Skills
  drawSectionHeading('Technical Skills');
  SKILL_CATEGORIES.forEach((cat) => {
    ensureSpace(8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const label = `${cat.title}: `;
    doc.text(label, marginX, y);

    const labelWidth = doc.getTextWidth(label);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const skillsText = cat.items.join(', ');
    const wrappedSkills = doc.splitTextToSize(skillsText, contentWidth - labelWidth);
    doc.text(wrappedSkills, marginX + labelWidth, y);
    y += wrappedSkills.length * 4.5 + 1.2;
  });

  // Projects
  drawSectionHeading('Projects');
  PROJECTS.forEach((proj) => {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(proj.title, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(100, 116, 139);
    doc.text(proj.technologies.join(' · '), pageWidth - marginX, y, { align: 'right' });
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.3);
    doc.setTextColor(51, 65, 85);
    const descLines = doc.splitTextToSize(proj.description, contentWidth);
    doc.text(descLines, marginX, y);
    y += descLines.length * 4.3;

    doc.setFontSize(8.6);
    doc.setTextColor(67, 56, 202);
    doc.text(`GitHub: ${proj.githubUrl}`, marginX, y);
    y += 5.5;
  });

  // Certifications
  drawSectionHeading('Certifications');
  CERTIFICATIONS.forEach((cert) => {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(15, 23, 42);
    doc.text(`• ${cert.issuer} — ${cert.title}`, marginX, y);
    y += 4.4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    const focusLines = doc.splitTextToSize(cert.focus, contentWidth - 4);
    doc.text(focusLines, marginX + 3, y);
    y += focusLines.length * 4.2 + 1.5;
  });

  // Trigger clean client-side Blob download (works reliably inside iframes)
  const pdfBlob = doc.output('blob');
  const blobUrl = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = PROFILE.resumeFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
}
