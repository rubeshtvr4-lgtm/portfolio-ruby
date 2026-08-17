import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>RUBESH B - Resume</title>
  <style>
    @page {
      size: A4;
      margin: 20mm 15mm 20mm 15mm;
    }
    body {
      font-family: Arial, Helvetica, sans-serif;
      color: #000;
      background-color: #fff;
      line-height: 1.35;
      margin: 0;
      padding: 0;
      font-size: 11pt;
    }
    .header {
      text-align: center;
      margin-bottom: 12px;
    }
    .name {
      font-size: 22pt;
      font-weight: bold;
      letter-spacing: 1px;
      margin-bottom: 6px;
    }
    .contact-info {
      font-size: 10pt;
      margin-bottom: 4px;
    }
    .links {
      font-size: 9.5pt;
    }
    .links a {
      color: #000;
      text-decoration: none;
    }
    hr {
      border: none;
      border-top: 1.5px solid #000;
      margin: 12px 0 16px 0;
    }
    .section-title {
      font-weight: bold;
      font-size: 12pt;
      text-transform: uppercase;
      margin-top: 14px;
      margin-bottom: 6px;
      letter-spacing: 0.5px;
    }
    p {
      margin: 0 0 8px 0;
      font-size: 10pt;
      text-align: justify;
    }
    .edu-item {
      margin-bottom: 8px;
    }
    .edu-title {
      font-weight: bold;
      font-size: 10.5pt;
    }
    .edu-detail {
      font-size: 10pt;
    }
    .skill-row {
      font-size: 10pt;
      margin-bottom: 5px;
    }
    .skill-label {
      font-weight: bold;
    }
    ul {
      margin: 0 0 8px 0;
      padding-left: 18px;
      list-style-type: disc;
    }
    li {
      font-size: 10pt;
      margin-bottom: 4px;
    }
    .bold {
      font-weight: bold;
    }
  </style>
</head>
<body>

  <div class="header">
    <div class="name">RUBESH B</div>
    <div class="contact-info">
      Thiruvarur, Tamil Nadu &nbsp;|&nbsp; +91 8220504526 &nbsp;|&nbsp; rubeshtvr4@gmail.com
    </div>
    <div class="links">
      LinkedIn: linkedin.com/in/rubesh-b-908316328 &nbsp;|&nbsp; GitHub: github.com/rubeshtvr4-lgtm
    </div>
  </div>

  <hr />

  <div class="section-title">CAREER OBJECTIVE</div>
  <p>
    Aspiring and passionate Computer Engineer seeking a dynamic role in a forward-thinking technology organization where I can apply my knowledge of software development, system design, and emerging technologies to solve real-world problems, contribute to innovative projects, and continuously grow in the field of computing and technology.
  </p>

  <div class="section-title">EDUCATION</div>
  <div class="edu-item">
    <div class="edu-title">K.S.R. College of Engineering, Namakkal</div>
    <div class="edu-detail"><span class="bold">B.E. &ndash; Computer Science and Engineering</span> &nbsp;|&nbsp; CGPA: 8.2 / 10.00</div>
  </div>
  <div class="edu-item">
    <div class="edu-title">New Bharath Higher Secondary School, Thiruvarur</div>
    <div class="edu-detail"><span class="bold">HSC (12th)</span> &nbsp;|&nbsp; 74%</div>
  </div>
  <div class="edu-item">
    <div class="edu-title">New Bharath Higher Secondary School, Thiruvarur</div>
    <div class="edu-detail"><span class="bold">SSLC (10th)</span> &nbsp;|&nbsp; 73%</div>
  </div>

  <div class="section-title">TECHNICAL SKILLS</div>
  <div class="skill-row"><span class="skill-label">Programming Languages:</span> C, Python, Java, JavaScript</div>
  <div class="skill-row"><span class="skill-label">Web Technologies:</span> HTML, CSS</div>
  <div class="skill-row"><span class="skill-label">Database / Cloud:</span> MongoDB, Oracle Cloud Infrastructure</div>
  <div class="skill-row"><span class="skill-label">Tools &amp; Technologies:</span> MATLAB, Microsoft Excel, WordPress</div>

  <div class="section-title">CERTIFICATIONS &amp; COURSES</div>
  <ul>
    <li><span class="bold">Oracle Certified Foundations Associate</span> &mdash; Oracle Cloud Infrastructure 2025</li>
    <li><span class="bold">NPTEL Elite Certification: Cloud Computing</span> &mdash; <span class="bold">76% (Elite Category)</span></li>
    <li><span class="bold">MongoDB Online Course</span></li>
    <li><span class="bold">MATLAB Courses:</span> Calculations with Vectors and Matrices; Debugging and Error Handling; MATLAB Onramp; Signal Processing Onramp</li>
    <li><span class="bold">Coursera Courses:</span> Build a Free Website with WordPress; Introduction to Microsoft Excel; Business Analysis and Process Management</li>
  </ul>

  <div class="section-title">WORKSHOPS &amp; EVENTS</div>
  <ul>
    <li><span class="bold">Gen AI and Machine Learning Workshop</span> &mdash; K.S.R. College of Engineering, Namakkal</li>
    <li><span class="bold">Design Thinking Workshop</span> &mdash; K.S.R. College of Engineering, Namakkal</li>
    <li><span class="bold">Ideathon</span> &mdash; K.S.R. College of Engineering, Namakkal</li>
    <li><span class="bold">Symposium</span> &mdash; Kongu College of Engineering</li>
  </ul>

  <div class="section-title">ADDITIONAL ACTIVITIES</div>
  <ul>
    <li>Participated in technical workshops, ideathons, symposiums, and emerging-technology events.</li>
    <li>Participated in activities focused on Generative AI, Machine Learning, Design Thinking, and technology innovation.</li>
  </ul>

</body>
</html>
`;

async function generatePDF() {
  console.log('Launching browser to generate PDF...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
  
  const publicDir = path.join(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const outputPath = path.join(publicDir, 'Rubesh_B_Resume.pdf');
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '15mm',
      right: '15mm',
      bottom: '15mm',
      left: '15mm'
    }
  });

  await browser.close();
  console.log(`PDF successfully generated at: ${outputPath}`);
}

generatePDF().catch(err => {
  console.error('Error generating PDF:', err);
  process.exit(1);
});
