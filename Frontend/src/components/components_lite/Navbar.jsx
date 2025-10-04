import React from "react";
import { Link, useNavigate } from "react-router-dom";

// UI components
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";

// Icons
import { LogOut, User2 } from "lucide-react";

// Redux
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { setUser } from "@/redux/authSlice";

// API endpoint constant
import { USER_API_ENDPOINT } from "@/utils/data";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Logout handler
  const logoutHandler = async () => {
    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/logout`,
        {},
        { withCredentials: true }
      );

      if (res?.data?.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      } else {
        toast.error(res?.data?.message || "Error logging out. Please try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Error logging out. Please try again.");
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/images/logo.png" // ✅ Public folder se direct access
                alt="PhiJobs Logo"
                className="h-10 w-10 object-contain"
                onError={(e) => {
                  e.currentTarget.src = "/images/default-logo.png"; // ✅ fallback rakho
                }}
              />
              <span className="text-xl font-bold hidden sm:inline-block">
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-700 via-red-500 to-red-300 drop-shadow-lg drop-shadow-red-700/70">
                  PhiJobs Job Portal
                </span>
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex gap-6 font-medium">
            {user?.role === "Recruiter" ? (
              <>
                <Link to="/admin/companies" className="hover:text-[#6B3AC2]">
                  Companies
                </Link>
                <Link to="/admin/jobs" className="hover:text-[#6B3AC2]">
                  Jobs
                </Link>
              </>
            ) : (
              <>
                <Link to="/home" className="hover:text-[#6B3AC2]">Home</Link>
                <Link to="/browse" className="hover:text-[#6B3AC2]">Browse</Link>
                <Link to="/jobs" className="hover:text-[#6B3AC2]">Jobs</Link>
                <Link to="/creator" className="hover:text-[#6B3AC2]">About</Link>
              </>
            )}
          </nav>

          {/* Auth/User */}
          <div className="flex items-center gap-4">
            {!user ? (
              <div className="flex gap-2">
                <Link to="/login">
                  <Button variant="outline" className="text-sm px-4 py-2">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-2">
                    Register
                  </Button>
                </Link>
              </div>
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarImage
                      src={user?.profile?.profilePhoto || "/images/logo.png"}
                      alt={user?.fullname || "User Avatar"}
                    />
                  </Avatar>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar>
                      <AvatarImage
                        src={user?.profile?.profilePhoto || "/images/logo.png"}
                        alt={user?.fullname || "User Avatar"}
                      />
                    </Avatar>
                    <div>
                      <h3 className="font-medium">{user?.fullname}</h3>
                      <p className="text-sm text-muted-foreground">
                        {user?.profile?.bio}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-gray-600">
                    <div className="flex items-center gap-2">
                      <User2 size={18} />
                      <Link to="/profile">
                        <Button variant="link">Profile</Button>
                      </Link>
                    </div>
                    <div className="flex items-center gap-2">
                      <LogOut size={18} />
                      <Button onClick={logoutHandler} variant="link">
                        Logout
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
