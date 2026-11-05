
import { useEffect } from "react";
import { FaEnvelope } from "react-icons/fa";

declare global {
  interface Window {
    $zoho?: {
      salesiq?: {
        ready?: () => void;
        [key: string]: any;
      };
    };
  }
}

const SupportBot = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Prevent loading Zoho SalesIQ more than once
    if (document.getElementById("zsiqscript")) return;

    // Initialize Zoho SalesIQ
    window.$zoho = window.$zoho || {};

    window.$zoho.salesiq = window.$zoho.salesiq || {
      ready: function () {},
    };

    // Create Zoho SalesIQ script
    const script = document.createElement("script");

    script.id = "zsiqscript";
    script.src =
      "https://salesiq.zohopublic.com/widget?wc=siq04679031ac446291e6d84a181a32b827d3d35dd312a7b693d91956c53bd4c2dd";

    script.defer = true;

    // Load Zoho SalesIQ
    document.body.appendChild(script);

  }, []);

  return (
    <div className="fixed bottom-[100px] left-5 z-[9999] flex flex-col items-center space-y-1">

      {/* Email Support Button */}
      <button
        onClick={() =>
          (window.location.href = "mailto:danbraunstein57@gmail.com")
        }
        aria-label="Email Support"
        className="p-3 rounded-full shadow-lg bg-blue-800 hover:bg-blue-700 text-white transition"
      >
        <FaEnvelope size={18} />
      </button>

      <span className="text-sm text-black font-bold">
        Email Us
      </span>

    </div>
  );
};

export default SupportBot;
