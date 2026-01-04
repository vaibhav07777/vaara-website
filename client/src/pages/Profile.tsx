import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiPhone, FiMapPin, FiEdit2, FiSave, FiCamera } from "react-icons/fi";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: "Vaibhav",
    email: "vaibhav@vaara.com",
    phone: "+91 98765 43210",
    address: "Surat, Gujarat, India",
    bio: "3D printing enthusiast and collector"
  });

  const [editData, setEditData] = useState(userData);

  const handleSave = () => {
    setUserData(editData);
    setIsEditing(false);
    // In real app, save to backend
  };

  const handleCancel = () => {
    setEditData(userData);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-heading font-bold text-[#492c28] mb-8">
            My Profile
          </h1>

          <div className="bg-white rounded-3xl shadow-lg border border-border/50 overflow-hidden">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-primary to-[#ff8c42] p-8 text-white">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-4xl font-bold">
                    {userData.name.charAt(0)}
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-white text-primary rounded-full flex items-center justify-center hover:bg-white/90 transition-colors">
                    <FiCamera className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-1">{userData.name}</h2>
                  <p className="text-white/80">{userData.email}</p>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-heading font-bold text-[#492c28]">
                  Personal Information
                </h3>
                {!isEditing ? (
                  <Button onClick={() => setIsEditing(true)} variant="outline">
                    <FiEdit2 className="mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                      <FiSave className="mr-2" />
                      Save
                    </Button>
                    <Button onClick={handleCancel} variant="outline">
                      Cancel
                    </Button>
                  </div>
                )}
              </div>

              {/* Name */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <FiUser className="w-4 h-4" />
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none"
                  />
                ) : (
                  <p className="text-lg font-medium text-[#492c28] px-4 py-3 bg-gray-50 rounded-xl">
                    {userData.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <FiMail className="w-4 h-4" />
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none"
                  />
                ) : (
                  <p className="text-lg font-medium text-[#492c28] px-4 py-3 bg-gray-50 rounded-xl">
                    {userData.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <FiPhone className="w-4 h-4" />
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editData.phone}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none"
                  />
                ) : (
                  <p className="text-lg font-medium text-[#492c28] px-4 py-3 bg-gray-50 rounded-xl">
                    {userData.phone}
                  </p>
                )}
              </div>

              {/* Address */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <FiMapPin className="w-4 h-4" />
                  Address
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.address}
                    onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none"
                  />
                ) : (
                  <p className="text-lg font-medium text-[#492c28] px-4 py-3 bg-gray-50 rounded-xl">
                    {userData.address}
                  </p>
                )}
              </div>

              {/* Bio */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Bio
                </label>
                {isEditing ? (
                  <textarea
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none resize-none"
                  />
                ) : (
                  <p className="text-lg font-medium text-[#492c28] px-4 py-3 bg-gray-50 rounded-xl">
                    {userData.bio}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Account Stats */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <p className="text-3xl font-bold text-primary mb-2">12</p>
              <p className="text-muted-foreground">Total Orders</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <p className="text-3xl font-bold text-primary mb-2">5</p>
              <p className="text-muted-foreground">Wishlist Items</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <p className="text-3xl font-bold text-primary mb-2">₹45,600</p>
              <p className="text-muted-foreground">Total Spent</p>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}