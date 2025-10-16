import jsPDF from 'jspdf';

export interface PdfData {
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  boua: number;
  debtAmount: number;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  dateOfBirth: string;
}

export const generateDebtReliefPDF = (data: PdfData): void => {
  const doc = new jsPDF();

  const pageWidth = doc.internal.pageSize.width;
  const margin = 20;
  let yPosition = 20;

  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('Debt Relief Qualification Report', pageWidth / 2, yPosition, { align: 'center' });

  yPosition += 15;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, pageWidth / 2, yPosition, { align: 'center' });

  yPosition += 20;
  doc.setDrawColor(0, 123, 255);
  doc.setLineWidth(0.5);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 15;
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(34, 139, 34);
  doc.text('✓ CONGRATULATIONS - YOU QUALIFY!', pageWidth / 2, yPosition, { align: 'center' });

  yPosition += 15;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Personal Information', margin, yPosition);

  yPosition += 10;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);

  doc.text(`Name: ${data.firstName} ${data.lastName}`, margin + 5, yPosition);
  yPosition += 7;

  doc.text(`Email: ${data.email}`, margin + 5, yPosition);
  yPosition += 7;

  doc.text(`Phone: ${data.mobileNumber}`, margin + 5, yPosition);
  yPosition += 7;

  doc.text(`Date of Birth: ${data.dateOfBirth}`, margin + 5, yPosition);
  yPosition += 7;

  doc.text(`Address: ${data.address.street}`, margin + 5, yPosition);
  yPosition += 7;

  doc.text(`         ${data.address.city}, ${data.address.state} ${data.address.zip}`, margin + 5, yPosition);

  yPosition += 15;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Debt Information', margin, yPosition);

  yPosition += 10;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);

  doc.text(`Total Unsecured Debt: $${data.debtAmount.toLocaleString()}`, margin + 5, yPosition);
  yPosition += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(0, 123, 255);
  doc.text(`Eligible Relief Amount: $${data.boua.toLocaleString()}`, margin + 5, yPosition);

  yPosition += 20;
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 15;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Next Steps', margin, yPosition);

  yPosition += 10;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);

  const nextStepsText = [
    '1. A debt relief specialist will contact you within 24 hours',
    '2. They will review your personalized debt relief options',
    '3. You will receive a customized plan to help reduce your debt',
    '4. Keep this document for your records'
  ];

  nextStepsText.forEach(step => {
    doc.text(step, margin + 5, yPosition);
    yPosition += 7;
  });

  yPosition += 15;
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 10;
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text('This document is for informational purposes only and does not constitute a binding agreement.',
    pageWidth / 2, yPosition, { align: 'center', maxWidth: pageWidth - 2 * margin });

  yPosition += 5;
  doc.text('© 2025 Debt Connects dba journeypdf.com. All rights reserved.',
    pageWidth / 2, yPosition, { align: 'center' });

  const fileName = `Debt_Relief_Report_${data.lastName}_${new Date().getTime()}.pdf`;
  doc.save(fileName);
};
