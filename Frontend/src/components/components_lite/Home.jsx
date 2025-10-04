import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// Components
import Navbar from "./Navbar";
import Categories from "./Categories";
import LatestJobs from "./LatestJobs"; // <-- only one import
import Footer from "./Footer";
import Partner from "./Partner";

import useGetAllJobs from "@/hooks/useGetAllJobs";
import BannerImage from "@/assets/Banner.jpg";
import JobCards from "./JobCards";
const Home = () => {
  const { loading, error } = useGetAllJobs();
  const jobs = useSelector((state) => state.jobs.allJobs);
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "Recruiter") {
      navigate("/admin/companies");
    }
  }, [user, navigate]);

  return (
    <div>
      <Navbar />

      {/* Hero / Banner Section */}
      <section
        className="hero-banner"
        style={{
          width: "110%",
          minHeight: "600px",
          backgroundImage: `url(${BannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 20px",
          color: "#fff",
        }}
      >
        <div>
          <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>
           
          </h1>
          <p style={{ fontSize: "1.2rem", marginTop: "10px" }}>
       
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <Categories />

      {/* Latest Jobs Section (added below Categories) */}
      <section className="latest-jobs py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Latest Job Openings
          </h2>

          {loading && <p className="text-center text-gray-600">Loading jobs...</p>}
          {error && <p className="text-center text-red-500">Error: {error}</p>}
          {!loading && !error && jobs.length === 0 && (
            <p className="text-center text-gray-600">No jobs available currently.</p>
          )}
          {!loading && !error && jobs.length > 0 && (
            <LatestJobs jobs={jobs} />
          )}
        </div>
      </section>

      {/* Partner Section */}
      <Partner />

      <Footer />
    </div>
  );
};

export default Home;
