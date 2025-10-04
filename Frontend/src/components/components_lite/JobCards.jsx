import React from "react";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";

const JobCards = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="p-6 rounded-xl bg-white border border-gray-200 shadow-md cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] flex flex-col justify-between h-full"
    >
      <div className="mb-4">
        <h1 className="text-xl font-semibold text-gray-800 mb-1">{job.name}</h1>
        <p className="text-sm text-gray-500">India</p>
      </div>

      <div className="mb-4">
        <h2 className="text-lg font-bold text-[#6A38C2] mb-1">{job.title}</h2>
        <p className="text-sm text-gray-600 line-clamp-3">
          {job.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        <Badge className="text-blue-600 font-bold" variant="ghost">
          {job.position} Open Positions
        </Badge>
        <Badge className="text-[#FA4F09] font-bold" variant="ghost">
          {job.salary} LPA
        </Badge>
        <Badge className="text-[#6B3AC2] font-bold" variant="ghost">
          {job.location}
        </Badge>
        <Badge className="text-black font-bold" variant="ghost">
          {job.jobType}
        </Badge>
      </div>
    </div>
  );
};

export default JobCards;
