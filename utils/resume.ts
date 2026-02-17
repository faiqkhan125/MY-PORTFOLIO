export const downloadResume = () => {
  const { jsPDF } = (window as any).jspdf;
  const doc = new jsPDF();
  
  // Design Constants
  const margin = 20;
  
  // Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(0, 0, 0);
  doc.text("MUHAMMAD FAIQ KHAN", 105, 20, { align: "center" });
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(80, 80, 80);
  doc.text("PHONE: +92 3052332590 | EMAIL: faiqkhan1882006@gmail.com", 105, 28, { align: "center" });
  doc.text("Karachi, Pakistan | https://my-portfolio-website.vercel.app", 105, 33, { align: "center" });
  
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, 40, 210 - margin, 40);
  
  let currentY = 50;

  // Section: SUMMARY
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text("SUMMARY", margin, currentY);
  currentY += 8;
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  const summary = "Innovative and detail-oriented Web Developer and AI Agents Developer with strong expertise in MERN Stack Development, Artificial Intelligence, and Remote Collaboration. Adept at building modern, scalable web applications, creating AI-driven solutions, and delivering high-quality projects for clients worldwide. Experienced in freelancing platforms like Fiverr and Upwork, with a proven record of handling real-world projects. Passionate about continuous learning and advancing technology to solve complex problems.";
  const summaryLines = doc.splitTextToSize(summary, 170);
  doc.text(summaryLines, margin, currentY);
  currentY += (summaryLines.length * 5) + 5;

  // Section: WORK EXPERIENCE
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text("WORK EXPERIENCE", margin, currentY);
  currentY += 8;

  // CodeAlpha
  doc.setFontSize(11);
  doc.text("Remote Internship – CodeAlpha", margin, currentY);
  currentY += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Intern – Web Development & AI Solutions", margin, currentY);
  currentY += 6;
  doc.text("• Contributed to web-based and AI-related projects in a remote professional environment.", margin + 5, currentY);
  currentY += 5;
  doc.text("• Gained hands-on experience in developing real-world applications.", margin + 5, currentY);
  currentY += 5;
  doc.text("• Collaborated with team members using modern tools and agile methodologies.", margin + 5, currentY);
  currentY += 10;

  // Freelance
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Freelancer – Fiverr & Upwork", margin, currentY);
  currentY += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Web Developer & AI Agents Developer", margin, currentY);
  currentY += 6;
  doc.text("• Delivered successful freelance projects to international clients.", margin + 5, currentY);
  currentY += 5;
  doc.text("• Developed responsive websites, AI-powered solutions, and automation tools.", margin + 5, currentY);
  currentY += 5;
  doc.text("• Built a reputation for providing high-quality services within deadlines.", margin + 5, currentY);
  currentY += 15;

  // Section: EDUCATION
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text("EDUCATION", margin, currentY);
  currentY += 8;

  // BSIT
  doc.setFontSize(11);
  doc.text("Bachelor of Science in Information Technology (BSIT)", margin, currentY);
  currentY += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Sir Syed University of Engineering & Technology, Karachi (2024 – 2028 | 3.3 CGPA)", margin, currentY);
  currentY += 8;

  // Intermediate
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Intermediate (Pre-Engineering)", margin, currentY);
  currentY += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Government College for Men, Nazimabad (Completed: 2024 | 65%)", margin, currentY);
  currentY += 8;

  // Matriculation
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Matriculation (Computer Science)", margin, currentY);
  currentY += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Programmer Secondary School (Completed: 2022 | 85%)", margin, currentY);
  currentY += 15;

  // Section: ADDITIONAL INFORMATION
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text("ADDITIONAL INFORMATION", margin, currentY);
  currentY += 8;

  doc.setFontSize(10);
  doc.text("Technical Skills:", margin, currentY);
  doc.setFont("helvetica", "normal");
  const skills = "HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB, Python, Git/GitHub, VS Code, Postman, Docker (Basics), AI Agents Development, Chatbot Development.";
  const skillLines = doc.splitTextToSize(skills, 140);
  doc.text(skillLines, margin + 35, currentY);
  currentY += (skillLines.length * 5) + 5;

  doc.setFont("helvetica", "bold");
  doc.text("Certifications:", margin, currentY);
  doc.setFont("helvetica", "normal");
  doc.text("MERN Stack Development – Saylani Mass IT Training (2023–2024)", margin + 35, currentY);
  currentY += 5;
  doc.text("AI Agents & Artificial Intelligence – Governor Sindh IT Initiative (2024–Present)", margin + 35, currentY);

  doc.save("Muhammad_Faiq_Khan_Resume.pdf");
};