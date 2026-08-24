const Footer = () => {
  return (
    <footer className="mt-auto flex flex-col items-center justify-between gap-2 border-t border-gray-200 px-8 py-5 text-xs text-gray-500 sm:flex-row">
      <p>
        © 2026 SmartWaste Management System
      </p>

      <div className="flex items-center gap-4">
        <span>IoT Enabled</span>
        <span>•</span>
        <span>Smart Collection</span>
        <span>•</span>
        <span>v1.0.0</span>
      </div>
    </footer>
  );
};

export default Footer;