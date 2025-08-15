import { useState, useEffect } from "react";
import { Sun, Moon, Bell, User, Shield, Globe, HelpCircle } from "lucide-react";

export default function Settings() {
  // States
  const [darkMode, setDarkMode] = useState(false);
  const [themeColor, setThemeColor] = useState("blue");
  const [fontSize, setFontSize] = useState("medium");
  const [language, setLanguage] = useState("English");
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);

  // Load saved preferences on mount
  useEffect(() => {
    const savedDark = localStorage.getItem("darkMode") === "true";
    const savedColor = localStorage.getItem("themeColor") || "blue";
    const savedFont = localStorage.getItem("fontSize") || "medium";
    const savedLang = localStorage.getItem("language") || "English";

    setDarkMode(savedDark);
    setThemeColor(savedColor);
    setFontSize(savedFont);
    setLanguage(savedLang);

    document.documentElement.classList.toggle("dark", savedDark);
    document.documentElement.style.setProperty("--theme-color", savedColor);
    document.documentElement.style.fontSize =
      savedFont === "small" ? "14px" : savedFont === "large" ? "18px" : "16px";
  }, []);

  // Save and apply dark mode
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Save and apply theme color
  useEffect(() => {
    localStorage.setItem("themeColor", themeColor);
    document.documentElement.style.setProperty("--theme-color", themeColor);
  }, [themeColor]);

  // Save and apply font size
  useEffect(() => {
    localStorage.setItem("fontSize", fontSize);
    document.documentElement.style.fontSize =
      fontSize === "small" ? "14px" : fontSize === "large" ? "18px" : "16px";
  }, [fontSize]);

  // Save language
  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  return (
    <div className="flex-1 p-6 bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 transition-all">
      <h1 className="text-3xl font-bold mb-6">⚙ Settings</h1>

      {/* Appearance */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-6">
        <div className="flex items-center gap-2 mb-4">
          {darkMode ? <Moon className="text-yellow-500" /> : <Sun className="text-yellow-500" />}
          <h2 className="text-xl font-semibold">Appearance</h2>
        </div>

        <div className="flex items-center justify-between mb-3">
          <span>Dark Mode</span>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-1 rounded-full ${darkMode ? "bg-green-500" : "bg-gray-300"}`}
          >
            {darkMode ? "ON" : "OFF"}
          </button>
        </div>

        <div className="mb-3">
          <label className="block mb-1">Theme Color</label>
          <select
            value={themeColor}
            onChange={(e) => setThemeColor(e.target.value)}
            className="p-2 rounded bg-gray-200 dark:bg-gray-700"
          >
            <option value="blue">Blue</option>
            <option value="purple">Purple</option>
            <option value="green">Green</option>
            <option value="red">Red</option>
          </select>
        </div>

        <div>
          <label className="block mb-1">Font Size</label>
          <select
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
            className="p-2 rounded bg-gray-200 dark:bg-gray-700"
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="text-red-500" />
          <h2 className="text-xl font-semibold">Notifications</h2>
        </div>

        <div className="flex items-center justify-between mb-3">
          <span>Email Notifications</span>
          <input
            type="checkbox"
            checked={emailNotif}
            onChange={() => setEmailNotif(!emailNotif)}
          />
        </div>

        <div className="flex items-center justify-between">
          <span>Push Notifications</span>
          <input
            type="checkbox"
            checked={pushNotif}
            onChange={() => setPushNotif(!pushNotif)}
          />
        </div>
      </div>

      {/* Account */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-6">
        <div className="flex items-center gap-2 mb-4">
          <User className="text-blue-500" />
          <h2 className="text-xl font-semibold">Account</h2>
        </div>
        <p>Update your profile, change password, and manage security.</p>
      </div>

      {/* Privacy */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="text-green-500" />
          <h2 className="text-xl font-semibold">Privacy & Security</h2>
        </div>
        <p>Manage your privacy settings and security preferences.</p>
      </div>

      {/* Language */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="text-purple-500" />
          <h2 className="text-xl font-semibold">Language & Region</h2>
        </div>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="p-2 rounded bg-gray-200 dark:bg-gray-700"
        >
          <option>English</option>
        </select>
      </div>

      {/* Support */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <div className="flex items-center gap-2 mb-4">
          <HelpCircle className="text-orange-500" />
          <h2 className="text-xl font-semibold">Support</h2>
        </div>
        <p>Need help? Visit our Help Center or contact support.</p>
      </div>
    </div>
  );
}
