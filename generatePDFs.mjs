import PDFDocument from 'pdfkit';
import fs from 'fs';

// ========== SAMPLE DATA ==========
const patient = {
  name: 'Ramesh Kumar',
  age: 41,
  gender: 'Male',
  patientId: 'DS-2026-04821',
  doctor: 'Dr. Anita Sharma',
  department: 'Cardiology',
  hospital: 'Apollo Hospital',
  admissionDate: 'March 5, 2026',
  dischargeDate: 'March 10, 2026',
  diagnosis: 'Acute Myocardial Infarction (Heart Attack)',
};

// ========== HELPERS ==========
function addHeader(doc, title, subtitle) {
  // Hospital name
  doc.fontSize(18).font('Helvetica-Bold').fillColor('#1a56db').text('Apollo Hospital', { align: 'center' });
  doc.fontSize(9).font('Helvetica').fillColor('#666').text('OPD Block B, Sector 12, New Delhi - 110001 | Tel: +91-11-2345-6789', { align: 'center' });
  doc.moveDown(0.3);
  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#ddd').stroke();
  doc.moveDown(0.8);

  // Title
  doc.fontSize(16).font('Helvetica-Bold').fillColor('#111').text(title, { align: 'center' });
  if (subtitle) {
    doc.fontSize(10).font('Helvetica').fillColor('#555').text(subtitle, { align: 'center' });
  }
  doc.moveDown(0.8);
  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#e5e7eb').stroke();
  doc.moveDown(0.6);
}

function addPatientInfo(doc) {
  const left = [
    ['Patient Name', patient.name],
    ['Age / Gender', `${patient.age} years / ${patient.gender}`],
    ['Patient ID', patient.patientId],
  ];
  const right = [
    ['Attending Doctor', patient.doctor],
    ['Department', patient.department],
    ['Date of Discharge', patient.dischargeDate],
  ];

  const startY = doc.y;
  left.forEach(([label, value], i) => {
    doc.fontSize(9).font('Helvetica-Bold').fillColor('#888').text(label.toUpperCase(), 50, startY + i * 18);
    doc.fontSize(10).font('Helvetica').fillColor('#222').text(value, 170, startY + i * 18);
  });
  right.forEach(([label, value], i) => {
    doc.fontSize(9).font('Helvetica-Bold').fillColor('#888').text(label.toUpperCase(), 320, startY + i * 18);
    doc.fontSize(10).font('Helvetica').fillColor('#222').text(value, 440, startY + i * 18);
  });
  doc.y = startY + 65;
  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#e5e7eb').stroke();
  doc.moveDown(0.8);
}

function addSection(doc, title) {
  doc.fontSize(12).font('Helvetica-Bold').fillColor('#1a56db').text(title);
  doc.moveDown(0.3);
}

function addBullet(doc, text, indent = 60) {
  doc.fontSize(10).font('Helvetica').fillColor('#333').text(`•  ${text}`, indent, doc.y, { width: 480 });
  doc.moveDown(0.15);
}

function addFooter(doc) {
  doc.moveDown(1.5);
  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#ddd').stroke();
  doc.moveDown(0.5);
  doc.fontSize(8).font('Helvetica').fillColor('#999').text('This is a computer-generated document for demonstration purposes only.', { align: 'center' });
  doc.text('DischargeShield © 2026 | Not a substitute for professional medical advice.', { align: 'center' });
}

// ========== 1. HOSPITAL DISCHARGE SUMMARY ==========
function generateDischargeSummary() {
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  doc.pipe(fs.createWriteStream('public/sample-discharge-summary.pdf'));

  addHeader(doc, 'HOSPITAL DISCHARGE SUMMARY', `Admission: ${patient.admissionDate} — Discharge: ${patient.dischargeDate}`);
  addPatientInfo(doc);

  addSection(doc, 'Diagnosis');
  doc.fontSize(10).font('Helvetica').fillColor('#333').text(patient.diagnosis, 60);
  doc.moveDown(0.5);

  addSection(doc, 'History of Present Illness');
  doc.fontSize(10).font('Helvetica').fillColor('#333').text(
    'Patient presented to the emergency department on March 5, 2026 with acute onset severe retrosternal chest pain radiating to the left arm, associated with diaphoresis and nausea. ECG showed ST-elevation in leads V1-V4. Troponin I was significantly elevated at 12.5 ng/mL. Patient was immediately taken for emergency percutaneous coronary intervention (PCI).',
    60, doc.y, { width: 475 }
  );
  doc.moveDown(0.5);

  addSection(doc, 'Procedures Performed');
  addBullet(doc, 'Emergency Coronary Angiography — revealed 95% occlusion in the Left Anterior Descending (LAD) artery');
  addBullet(doc, 'Percutaneous Coronary Intervention (PCI) with Drug-Eluting Stent placement in LAD');
  addBullet(doc, 'Post-procedure echocardiogram — Left Ventricular Ejection Fraction (LVEF) = 45%');
  doc.moveDown(0.3);

  addSection(doc, 'Hospital Course');
  doc.fontSize(10).font('Helvetica').fillColor('#333').text(
    'Post-PCI, patient was monitored in the Coronary Care Unit (CCU) for 48 hours. Vitals remained stable. Patient was mobilized gradually. Started on dual antiplatelet therapy, statin, beta-blocker, and ACE inhibitor. Cardiac rehabilitation counseling was provided. Patient is being discharged in a stable and improved condition with instructions for home care.',
    60, doc.y, { width: 475 }
  );
  doc.moveDown(0.5);

  addSection(doc, 'Discharge Medications');
  const meds = [
    'Aspirin 75 mg — once daily, morning with food',
    'Clopidogrel (Plavix) 75 mg — once daily, after lunch',
    'Atorvastatin (Lipitor) 40 mg — once daily, morning with food',
    'Metoprolol 25 mg — once daily, before bed',
    'Ramipril 2.5 mg — once daily, morning',
  ];
  meds.forEach(m => addBullet(doc, m));
  doc.moveDown(0.3);

  addSection(doc, 'Follow-Up Instructions');
  addBullet(doc, 'Cardiologist follow-up: Dr. Anita Sharma, March 24, 2026 at 10:30 AM — Apollo Hospital, OPD Block B, Room 204');
  addBullet(doc, 'General Physician follow-up: Dr. Rajiv Menon, April 2, 2026');
  addBullet(doc, 'Blood test (INR + Lipid Panel) at local lab before first follow-up');

  addSection(doc, 'Emergency Warning Signs');
  const signs = [
    'Chest pain or tightness lasting more than 5 minutes',
    'Sudden difficulty breathing or shortness of breath',
    'Pain spreading to left arm, jaw, or back',
    'Fainting, dizziness, or loss of consciousness',
  ];
  signs.forEach(s => addBullet(doc, s));

  addFooter(doc);
  doc.end();
  console.log('✅ Generated: sample-discharge-summary.pdf');
}

// ========== 2. PRESCRIPTION ==========
function generatePrescription() {
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  doc.pipe(fs.createWriteStream('public/sample-prescription.pdf'));

  addHeader(doc, 'PRESCRIPTION', `Date: ${patient.dischargeDate}`);
  addPatientInfo(doc);

  doc.fontSize(14).font('Helvetica-Bold').fillColor('#111').text('℞', 50, doc.y);
  doc.moveDown(0.8);

  const prescriptions = [
    { name: 'Tab. Aspirin', dose: '75 mg', freq: 'Once daily', timing: 'Morning, with breakfast', duration: 'Lifelong (until advised otherwise)', notes: 'Do NOT stop without consulting cardiologist. Prevents blood clots near stent.' },
    { name: 'Tab. Clopidogrel (Plavix)', dose: '75 mg', freq: 'Once daily', timing: 'After lunch', duration: 'Minimum 12 months', notes: 'Critical for stent patency. Must not be skipped.' },
    { name: 'Tab. Atorvastatin (Lipitor)', dose: '40 mg', freq: 'Once daily', timing: 'Morning, with breakfast', duration: 'Long-term', notes: 'Report any unusual muscle pain or weakness to doctor immediately.' },
    { name: 'Tab. Metoprolol', dose: '25 mg', freq: 'Once daily', timing: 'At bedtime', duration: 'As directed', notes: 'Lowers heart rate. Do NOT stop suddenly — must be tapered.' },
    { name: 'Tab. Ramipril', dose: '2.5 mg', freq: 'Once daily', timing: 'Morning', duration: 'As directed', notes: 'Protects heart muscle. Monitor for dry cough or dizziness.' },
  ];

  prescriptions.forEach((rx, idx) => {
    doc.fontSize(11).font('Helvetica-Bold').fillColor('#1a56db').text(`${idx + 1}. ${rx.name}`, 60);
    doc.fontSize(10).font('Helvetica').fillColor('#333');
    doc.text(`   Dose: ${rx.dose}  |  Frequency: ${rx.freq}  |  Timing: ${rx.timing}`, 70);
    doc.text(`   Duration: ${rx.duration}`, 70);
    doc.fontSize(9).font('Helvetica-Oblique').fillColor('#666').text(`   Note: ${rx.notes}`, 70, doc.y, { width: 460 });
    doc.moveDown(0.6);
  });

  doc.moveDown(0.5);
  addSection(doc, 'General Instructions');
  addBullet(doc, 'Take all medications as prescribed. Do not alter doses without medical consultation.');
  addBullet(doc, 'Avoid over-the-counter NSAIDs (ibuprofen, diclofenac) — they may interfere with blood thinners.');
  addBullet(doc, 'Report any signs of bleeding: blood in stool, black stools, bleeding gums, unusual bruising.');
  addBullet(doc, 'Keep a daily log of blood pressure readings.');

  doc.moveDown(1.5);
  doc.fontSize(10).font('Helvetica-Bold').fillColor('#111').text('Prescribing Physician:', 50);
  doc.moveDown(0.3);
  doc.fontSize(11).font('Helvetica').fillColor('#333').text('Dr. Anita Sharma, MD, DM (Cardiology)', 50);
  doc.fontSize(9).font('Helvetica').fillColor('#888').text('Registration No: MCI-DEL-28491', 50);
  doc.text('Apollo Hospital, Department of Cardiology', 50);

  addFooter(doc);
  doc.end();
  console.log('✅ Generated: sample-prescription.pdf');
}

// ========== 3. LAB TEST REPORT ==========
function generateLabReport() {
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  doc.pipe(fs.createWriteStream('public/sample-lab-report.pdf'));

  addHeader(doc, 'LABORATORY TEST REPORT', 'Blood Investigation Report');
  addPatientInfo(doc);

  doc.fontSize(9).font('Helvetica-Bold').fillColor('#888').text('SAMPLE COLLECTED', 50, doc.y);
  doc.fontSize(10).font('Helvetica').fillColor('#222').text('March 5, 2026, 06:45 AM (Fasting)', 170, doc.y - 12);
  doc.moveDown(0.3);
  doc.fontSize(9).font('Helvetica-Bold').fillColor('#888').text('REPORT DATE', 50, doc.y);
  doc.fontSize(10).font('Helvetica').fillColor('#222').text('March 5, 2026, 02:30 PM', 170, doc.y - 12);
  doc.moveDown(1);

  // Table Header
  const tableTop = doc.y;
  const cols = [50, 200, 310, 395, 470];
  doc.rect(50, tableTop, 495, 22).fill('#f0f4ff');
  doc.fontSize(9).font('Helvetica-Bold').fillColor('#1a56db');
  doc.text('TEST', cols[0] + 5, tableTop + 6);
  doc.text('RESULT', cols[1] + 5, tableTop + 6);
  doc.text('UNIT', cols[2] + 5, tableTop + 6);
  doc.text('NORMAL RANGE', cols[3] + 5, tableTop + 6);

  const tests = [
    { test: 'Troponin I', result: '12.5 ↑↑', unit: 'ng/mL', range: '< 0.04', flag: true },
    { test: 'CK-MB', result: '89.2 ↑↑', unit: 'U/L', range: '5 - 25', flag: true },
    { test: 'Total Cholesterol', result: '268 ↑', unit: 'mg/dL', range: '< 200', flag: true },
    { test: 'LDL Cholesterol', result: '182 ↑', unit: 'mg/dL', range: '< 100', flag: true },
    { test: 'HDL Cholesterol', result: '38 ↓', unit: 'mg/dL', range: '> 40', flag: true },
    { test: 'Triglycerides', result: '240 ↑', unit: 'mg/dL', range: '< 150', flag: true },
    { test: 'HbA1c', result: '5.8', unit: '%', range: '< 6.0', flag: false },
    { test: 'Fasting Blood Sugar', result: '104', unit: 'mg/dL', range: '70 - 100', flag: false },
    { test: 'Serum Creatinine', result: '0.9', unit: 'mg/dL', range: '0.7 - 1.3', flag: false },
    { test: 'BUN', result: '14', unit: 'mg/dL', range: '7 - 20', flag: false },
    { test: 'Hemoglobin', result: '13.8', unit: 'g/dL', range: '13.0 - 17.0', flag: false },
    { test: 'WBC Count', result: '11,200 ↑', unit: '/µL', range: '4,000 - 10,000', flag: true },
    { test: 'Platelet Count', result: '2,45,000', unit: '/µL', range: '1.5 - 4.0 Lakhs', flag: false },
    { test: 'INR', result: '1.0', unit: '', range: '0.8 - 1.2', flag: false },
    { test: 'Sodium', result: '139', unit: 'mEq/L', range: '136 - 145', flag: false },
    { test: 'Potassium', result: '4.2', unit: 'mEq/L', range: '3.5 - 5.0', flag: false },
  ];

  let rowY = tableTop + 24;
  tests.forEach((t, i) => {
    if (i % 2 === 0) {
      doc.rect(50, rowY, 495, 18).fill('#fafbff');
    }
    doc.fontSize(9).font('Helvetica').fillColor(t.flag ? '#dc2626' : '#333');
    doc.text(t.test, cols[0] + 5, rowY + 4, { width: 145 });
    doc.font(t.flag ? 'Helvetica-Bold' : 'Helvetica').text(t.result, cols[1] + 5, rowY + 4, { width: 100 });
    doc.font('Helvetica').fillColor('#555').text(t.unit, cols[2] + 5, rowY + 4, { width: 80 });
    doc.fillColor('#888').text(t.range, cols[3] + 5, rowY + 4, { width: 100 });
    rowY += 18;
  });
  doc.y = rowY + 10;

  doc.moveDown(0.5);
  addSection(doc, 'Remarks');
  doc.fontSize(10).font('Helvetica').fillColor('#333').text(
    '• Troponin I and CK-MB significantly elevated — consistent with acute myocardial infarction.\n• Lipid profile indicates hyperlipidemia — statin therapy initiated.\n• Mild leukocytosis — likely stress response, monitor during follow-up.\n• Renal function and electrolytes within normal limits.',
    60, doc.y, { width: 475 }
  );

  doc.moveDown(1);
  doc.fontSize(10).font('Helvetica-Bold').fillColor('#111').text('Verified by:', 50);
  doc.fontSize(10).font('Helvetica').fillColor('#333').text('Dr. Priya Nair, MD (Pathology)', 50);
  doc.fontSize(9).fillColor('#888').text('Apollo Diagnostics Laboratory', 50);

  addFooter(doc);
  doc.end();
  console.log('✅ Generated: sample-lab-report.pdf');
}

// ========== 4. FOLLOW-UP SCHEDULE ==========
function generateFollowUpSchedule() {
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  doc.pipe(fs.createWriteStream('public/sample-followup-schedule.pdf'));

  addHeader(doc, 'FOLLOW-UP & RECOVERY SCHEDULE', 'Post-Discharge Care Plan');
  addPatientInfo(doc);

  addSection(doc, 'Week 1 (March 10 – March 16, 2026)');
  const week1 = [
    'Rest at home. No heavy lifting. Light indoor walking only (10 min, twice daily).',
    'Take all prescribed medications on time.',
    'Monitor blood pressure twice daily (morning and evening). Record readings.',
    'Blood test: INR and Lipid Panel — at local lab before Thursday.',
    'Thursday: Follow-up phone call with Dr. Sharma\'s office.',
    'Saturday: Begin 15-minute outdoor walks if comfortable.',
    'Sunday: Weigh yourself and record in diary.',
  ];
  week1.forEach(t => addBullet(doc, t));
  doc.moveDown(0.5);

  addSection(doc, 'Week 2 (March 17 – March 23, 2026)');
  const week2 = [
    'Increase walking to 20 minutes daily, at a comfortable pace.',
    'Begin light stretching exercises (as per cardiac rehab guidance).',
    'Climb one flight of stairs slowly, once or twice a day.',
    'Continue blood pressure and weight monitoring.',
    'Prepare questions for upcoming cardiologist appointment.',
  ];
  week2.forEach(t => addBullet(doc, t));
  doc.moveDown(0.5);

  addSection(doc, 'Scheduled Appointments');
  doc.moveDown(0.3);

  // Appointment 1
  doc.rect(55, doc.y, 490, 70).fillAndStroke('#f0f4ff', '#dbeafe');
  const appt1Y = doc.y + 10;
  doc.fontSize(11).font('Helvetica-Bold').fillColor('#1a56db').text('Cardiology Follow-Up', 70, appt1Y);
  doc.fontSize(10).font('Helvetica').fillColor('#333');
  doc.text('Doctor: Dr. Anita Sharma', 70, appt1Y + 16);
  doc.text('Date: March 24, 2026 at 10:30 AM', 70, appt1Y + 30);
  doc.text('Location: Apollo Hospital, OPD Block B, Room 204', 70, appt1Y + 44);
  doc.y = appt1Y + 70;
  doc.moveDown(0.5);

  // Appointment 2
  doc.rect(55, doc.y, 490, 70).fillAndStroke('#fefce8', '#fef08a');
  const appt2Y = doc.y + 10;
  doc.fontSize(11).font('Helvetica-Bold').fillColor('#a16207').text('General Physician Review', 70, appt2Y);
  doc.fontSize(10).font('Helvetica').fillColor('#333');
  doc.text('Doctor: Dr. Rajiv Menon', 70, appt2Y + 16);
  doc.text('Date: April 2, 2026 (Time to be confirmed)', 70, appt2Y + 30);
  doc.text('Purpose: Routine review of medications and blood pressure', 70, appt2Y + 44);
  doc.y = appt2Y + 70;
  doc.moveDown(0.8);

  addSection(doc, 'What to Bring to Appointments');
  addBullet(doc, 'This follow-up schedule document');
  addBullet(doc, 'Lab test reports (INR, Lipid Panel)');
  addBullet(doc, 'Blood pressure and weight diary');
  addBullet(doc, 'Current list of medications');
  addBullet(doc, 'Original discharge summary');
  addBullet(doc, 'Any questions about diet, activity, or medication side effects');

  addSection(doc, 'Diet & Lifestyle Reminders');
  addBullet(doc, 'Eat heart-healthy: fruits, vegetables, whole grains, lean proteins');
  addBullet(doc, 'Avoid: fried foods, excess salt, red meat, sugary drinks, alcohol');
  addBullet(doc, 'No smoking. Avoid secondhand smoke exposure.');
  addBullet(doc, 'Sleep 7-8 hours. Manage stress through deep breathing or meditation.');

  addFooter(doc);
  doc.end();
  console.log('✅ Generated: sample-followup-schedule.pdf');
}

// ========== RUN ALL ==========
generateDischargeSummary();
generatePrescription();
generateLabReport();
generateFollowUpSchedule();
console.log('\n🎉 All 4 PDFs generated in /public folder!');
