import { useState } from "react";
import { ChangePasswordModal } from "../../auth/components/ChangePasswordModal";
export function Header() {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setIsPasswordModalOpen(true)}
        className="text-xs text-slate-300 hover:text-white"
      >
        Change Password
      </button>
      {/* Conditionally rendered with clean automatic reset */}
      {isPasswordModalOpen && (
        <ChangePasswordModal onClose={() => setIsPasswordModalOpen(false)} />
      )}
    </>
  );
}