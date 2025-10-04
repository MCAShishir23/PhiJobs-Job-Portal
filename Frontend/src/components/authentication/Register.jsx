import React, { useEffect, useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";

const Register = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "",
    phoneNumber: "",
    pancard: "",
    adharcard: "",
    file: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const ChangeFilehandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };


  
  const submitHandler = async (e) => {

    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("password", input.password);
    formData.append("pancard", input.pancard);
    formData.append("adharcard", input.adharcard);
    formData.append("role", input.role);
    formData.append("phoneNumber", input.phoneNumber);
    if (input.file) formData.append("file", input.file);

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_ENDPOINT}/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      const errorMessage = error.response
        ? error.response.data.message
        : "An unexpected error occurred.";
      toast.error(errorMessage);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);
  

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 items-center justify-center bg-gradient-to-r from-purple-200 via-pink-100 to-blue-200 p-4">
        <div className="flex flex-col md:flex-row w-full max-w-5xl min-h-[75vh] bg-white rounded-xl shadow-xl overflow-hidden">

          {/* ✅ Left Image Section (Responsive) */}
          <div className="w-full md:w-1/2 h-48 md:h-auto">
            <img
              src="/images/Register.png"
              alt="Register Visual"
              className="w-full h-full object-cover"
            />
          </div>

          {/* ✅ Right Form Section (Compact & Centered) */}
          <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-4">
              Create Your Account
            </h2>
            <form onSubmit={submitHandler} className="space-y-3 md:space-y-4">

              <div>
                <Label>Fullname</Label>
                <Input
                  type="text"
                  value={input.fullname}
                  name="fullname"
                  onChange={changeEventHandler}
                  placeholder="John Doe"
                  className="bg-gray-100 rounded-md border-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={input.email}
                  name="email"
                  onChange={changeEventHandler}
                  placeholder="johndoe@gmail.com"
                  className="bg-gray-100 rounded-md border-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={input.password}
                  name="password"
                  onChange={changeEventHandler}
                  placeholder="********"
                  className="bg-gray-100 rounded-md border-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <Label>PAN Card Number</Label>
                <Input
                  type="text"
                  value={input.pancard}
                  name="pancard"
                  onChange={changeEventHandler}
                  placeholder="ABCDEF1234G"
                  className="bg-gray-100 rounded-md border-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <Label>Aadhar Card Number</Label>
                <Input
                  type="text"
                  value={input.adharcard}
                  name="adharcard"
                  onChange={changeEventHandler}
                  placeholder="123456789012"
                  className="bg-gray-100 rounded-md border-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <Label>Phone Number</Label>
                <Input
                  type="tel"
                  value={input.phoneNumber}
                  name="phoneNumber"
                  onChange={changeEventHandler}
                  placeholder="+1234567890"
                  className="bg-gray-100 rounded-md border-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Role */}
              <RadioGroup className="flex items-center gap-4 my-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <Input
                    type="radio"
                    name="role"
                    value="Student"
                    checked={input.role === "Student"}
                    onChange={changeEventHandler}
                  />
                  Applicant
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <Input
                    type="radio"
                    name="role"
                    value="Recruiter"
                    checked={input.role === "Recruiter"}
                    onChange={changeEventHandler}
                  />
                  Recruiter
                </label>
              </RadioGroup>

              {/* Profile Photo */}
              <div className="flex flex-col gap-2">
                <Label>Profile Photo</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={ChangeFilehandler}
                  className="cursor-pointer"
                />
              </div>

              {/* Submit Button */}
              {loading ? (
                <div className="flex items-center justify-center my-4">
                  <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-blue-600 mx-auto"></div>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full py-2.5 md:py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition shadow-md hover:shadow-lg"
                >
                  Register
                </button>
              )}

              {/* Login link */}
              <p className="text-center text-gray-600 mt-1 md:mt-2 text-sm md:text-base">
                Already have an account?{" "}
                <Link to="/login" className="text-blue-600 font-medium hover:underline">
                  Login
                </Link>
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;
