import React, { useState } from "react";

export default function Hero({ accent }) {
  const [photo, setPhoto] = useState(null);

  // 📸 Image Upload Function
  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(URL.createObjectURL(file));
    }
  };

  return (
    <section className="text-center space-y-6">
      {/* 📷 Round Image */}
      <div className="flex justify-center">
        <label className="cursor-pointer relative group">
          <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[var(--accent)] shadow-lg">
            {photo ? (
              <img src={photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-800 text-gray-500">
                + Add Photo
              </div>
            )}
          </div>
        </label>
      </div>

      {/* 💬 Text */}
      <h2 className="text-4xl font-bold">Hello, I'm <span style={{ color: accent }}>Your Name</span></h2>
      <p className="text-lg text-gray-600 dark:text-gray-400">
        I'm a Frontend Developer passionate about clean UI & smooth UX.
      </p>
    </section>
  );
}
