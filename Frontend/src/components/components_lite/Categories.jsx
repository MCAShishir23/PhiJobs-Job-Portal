import React, { useRef, useEffect } from "react";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";

const Category = [
  // Software Development & Engineering
  "Software Engineer",
  "Software Developer",
  "Backend Developer",
  "Frontend Developer",
  "Full Stack Developer",
  "MERN Stack Developer",
  "Java Developer",
  "Python Developer",
  "Ruby Developer",
  "PHP Developer",
  "C++ Developer",
  "C# Developer",
  "JavaScript Developer",
  "Node.js Developer",
  "React Developer",
  "Angular Developer",
  "Vue.js Developer",
  "Django Developer",
  "Spring Boot Developer",
  "Flutter Developer",
  "Swift Developer",
  "Kotlin Developer",
  "Objective-C Developer",
  "Go Developer",
  "Rust Developer",
  "Scala Developer",
  "Perl Developer",
  "Elixir Developer",
  "TypeScript Developer",
  "Golang Developer",
  "Android Developer",
  "iOS Developer",
  "Mobile App Developer",
  "Game Developer",
  "Unity Developer",
  "Unreal Engine Developer",
  "Embedded Systems Engineer",
  "Blockchain Developer",
  "Smart Contract Developer",
  "Cryptocurrency Developer",
  "AR/VR Developer",
  "AI Engineer",
  "Machine Learning Engineer",
  "Deep Learning Engineer",
  "NLP Engineer",
  "Computer Vision Engineer",
  "Data Scientist",
  "Data Analyst",
  "Data Engineer",
  "Big Data Engineer",
  "Data Architect",
  "Database Administrator (DBA)",
  "Database Developer",
  "ETL Developer",
  "BI Developer",
  "Data Modeler",
  "Data Visualization Specialist",
  "Data Governance Specialist",
  "Data Quality Analyst",
  "Data Operations Engineer",
  // DevOps, Cloud & System Engineering
  "DevOps Engineer",
  "Cloud Engineer",
  "Cloud Architect",
  "AWS Engineer",
  "Azure Engineer",
  "Google Cloud Engineer",
  "Cloud Consultant",
  "Cloud Administrator",
  "Site Reliability Engineer (SRE)",
  "Infrastructure Engineer",
  "Systems Engineer",
  "Systems Administrator",
  "Network Engineer",
  "Network Administrator",
  "Network Architect",
  "Security Engineer",
  "Security Analyst",
  "Penetration Tester",
  "Ethical Hacker",
  "Incident Responder",
  "SOC Analyst",
  "Forensic Analyst",
  "Compliance Analyst",
  "Identity and Access Management (IAM) Engineer",
  "Firewall Engineer",
  "Endpoint Security Engineer",
  "Cloud Security Engineer",
  "Application Security Engineer",
  "Cybersecurity Consultant",
  "Cybersecurity Architect",
  "Chief Information Security Officer (CISO)",
  "IT Support Specialist",
  "Help Desk Technician",
  "Technical Support Engineer",
  "IT Technician",
  "IT Coordinator",
  "IT Manager",
  "IT Director",
  "Chief Information Officer (CIO)",
  "Chief Technology Officer (CTO)",
  // UX/UI & Creative Roles
  "UX Designer",
  "UI Designer",
  "Interaction Designer",
  "Visual Designer",
  "Product Designer",
  "UX Researcher",
  "Usability Analyst",
  "Information Architect",
  "Wireframe Specialist",
  "Prototyping Specialist",
  "Design Systems Manager",
  "Creative Director",
  "Art Director",
  "Graphic Designer",
  "Motion Graphics Designer",
  "3D Designer",
  "UI Developer",
  "UX/UI Developer",
  "Front-End Designer",
  "Web Designer",
  "Responsive Web Designer",
  "Mobile UI Designer",
  "Game UI Designer",
  "Packaging Designer",
  "Brand Designer",
  "Illustrator",
  "Storyboard Artist",
  "Visual Effects (VFX) Artist",
  "3D Animator",
  "2D Animator",
  "Character Designer",
  "Texture Artist",
  "Lighting Artist",
  "Rigging Artist",
  "Compositing Artist",
  // Product & Project Management
  "Product Manager",
  "Product Owner",
  "Product Analyst",
  "Product Marketing Manager",
  "Scrum Master",
  "Agile Coach",
  "Project Manager",
  "Program Manager",
  "Portfolio Manager",
  "Project Coordinator",
  "Project Scheduler",
  "Business Analyst",
  "Business Systems Analyst",
  "Requirements Analyst",
  "Change Manager"
];

const Categories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const searchjobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  // Auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollLeft += 2; // scroll speed
        if (
          scrollRef.current.scrollLeft + scrollRef.current.offsetWidth >=
          scrollRef.current.scrollWidth
        ) {
          scrollRef.current.scrollLeft = 0;
        }
      }
    }, 20); // interval speed
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-12 bg-gray-50">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-black">Categories</h1>
        <p className="text-gray-600 mt-2">Explore our extensive job market.</p>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto py-4 px-2 scroll-smooth scrollbar-hide"
      >
        {Category.map((category, index) => (
          <Button
            key={index}
            onClick={() => searchjobHandler(category)}
           
            
          >
            {category}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Categories;
