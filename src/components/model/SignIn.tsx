"use client";
import { useModalStore } from "@/store/useModalstore";
import Modal from "./Modal";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

export default function SignIn() {
  const { inSignInOpen, closeSignIn } = useModalStore();

  return (
    <Modal onClose={closeSignIn} isOpen={inSignInOpen}>
      <div className="text-center">
        <h2>Sign In</h2>

        <p className="text-sm text-gray-400 mb-8">
          Sign in functionality is currently under development. Please check
          back.
        </p>

        <div className="space-y-4">
          <button className="w-full flex items-center justify-center gap-3 py-3 rounded-full cursor-pointer bg-white text-black font-medium hover:bg-gray-200 transition">
            <FcGoogle size={20} className="text-xl ">
              Continue with Google
            </FcGoogle>
          </button>
             <button className="w-full flex items-center justify-center gap-3 py-3 rounded-full cursor-pointer bg-hover text-white font-medium hover:bg-[#202020]transition">
            <FaGithub size={20} className="text-xl ">
              Continue with Github
            </FaGithub>
          </button>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-8 text-center"> By continuing,you agree to our Terms & Privacy Policy</p>
    </Modal>
  );
}
