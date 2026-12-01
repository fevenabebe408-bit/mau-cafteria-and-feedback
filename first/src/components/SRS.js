function SRS() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>MEKDELA AMBA UNIVERSITY</h1>
      <h2>COLLAGE OF COMPUTING AND INFORMATICS</h2>
      <h3>PROJECT TITLE: CAFTERIA MENU AND FEEDBACK</h3>
      
      <h2>Introduction</h2>
      <p>The Cafeteria Menu and Feedback System is a web-based application developed for Mekdela Amba University to improve cafeteria service management. Currently, menu updates and student feedback are handled manually, which makes communication slow and inefficient. There is no structured system to store student opinions, ratings, or daily menu records. In addition, student identification is not digitally connected with cafeteria services.</p>
      
      <p>This system is a digital solution designed to manage cafeteria meal access and gather student feedback at the university. It is needed to prevent ID misuse, automate meal verification, and provide a platform for student-administration communication. The system will be used in the university cafeteria environment and by students via mobile or web interfaces.</p>
      
      <h3>1.1 Scope of the System</h3>
      <p>This proposed system will provide a centralized digital platform where students can view daily menus, upload their photo linked to their university ID, and submit ratings and feedback. Cafeteria staff and administrators will manage menus and monitor feedback through the system. The application will be used within the university environment and accessed through computers and mobile devices connected to the internet.</p>
      
      <h3>1.2 Benefits of the System</h3>
      <p>The proposed system improves communication between students and cafeteria management. It provides a structured way to collect and store feedback, which helps improve food quality and service delivery. The system enhances transparency in menu management and ensures that student identification is digitally recorded. It reduces paperwork and manual record keeping while increasing efficiency and accuracy in cafeteria operations.</p>
      
      <h2>2. Objective of the Project</h2>
      <h3>2.1 General Objective</h3>
      <p>The project aims to develop a secure and efficient cafeteria management system that improves menu communication and feedback collection at Mekdela Amba University.</p>
      
      <h3>2.2 Specific Objectives</h3>
      <ul>
        <li>To develop a secure and efficient cafeteria management system that prevents ID fraud and enhances communication between students and administration.</li>
        <li>To implement an ID-locking mechanism that prevents one person from using another's ID.</li>
        <li>To create an automated audio announcement system for meal verification.</li>
        <li>To establish an anonymous feedback loop for cafeteria services.</li>
        <li>To provide a notification system for university-wide events.</li>
      </ul>
      
      <h2>3. Target Beneficiaries of the System</h2>
      <p>The primary beneficiaries of the system are the university administration, students, and cafeteria staff.</p>
      
      <h2>4. Requirements of the Proposed System</h2>
      <h3>4.1 Functional Requirements</h3>
      <ul>
        <li>The system shall allow administrators to log in securely using authorized credentials.</li>
        <li>The system shall allow administrators to add, edit, and delete cafeteria menu items.</li>
        <li>The system shall allow students to register using their university ID and upload a personal photo.</li>
        <li>The system shall allow students to submit ratings and written feedback.</li>
      </ul>
      
      <h3>4.2 Non-Functional Requirements</h3>
      <ul>
        <li>The system shall perform efficiently and load pages within a short response time.</li>
        <li>The system shall ensure data security and privacy.</li>
        <li>The system shall provide a user-friendly interface.</li>
      </ul>
      
      <h2>5. Methodology</h2>
      <h3>5.1 Overview of Project Phases</h3>
      <p>The project will follow the standard software development lifecycle: Requirement Analysis, System Design, Implementation, Testing, and Deployment.</p>
      
      <h3>5.2 Development Tools (Tech Stack)</h3>
      <ul>
        <li>Front-end: React for the user interface</li>
        <li>Back-end: Next.js for processing</li>
        <li>Database: MongoDB</li>
        <li>Audio Tools: Text-to-Speech libraries</li>
      </ul>
      
      <h2>6. Conclusion / SRS Summary</h2>
      <p>This SRS document presents a clear description of the Cafeteria Menu and Feedback System tailored specifically for Mekdela Amba University.</p>
    </div>
  );
}

export default SRS;