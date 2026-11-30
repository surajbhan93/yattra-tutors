// src/components/tutor-flow/ApplicationReceived.tsx
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import NavBar from "@/components/navbar/NavBar";
import Footer from "@/components/landing/Footer";
import { CheckCircle, Clock, Bell, UserCheck } from "lucide-react";
import OnboardingStepper from "@/components/tutor-flow/OnboardingStepper";
import { lora } from "@/lib/fonts";

export default function ApplicationReceived() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F2E9]">
      <NavBar />

      {/* Stepper */}
      <div className="mx-auto w-full max-w-3xl px-4 pt-6">
        <OnboardingStepper currentStep={4} />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-1 items-center justify-center px-4 py-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg rounded-lg border border-[#1C2B22]/10 bg-white px-8 py-10 text-center"
        >
          {/* ICON */}
          <div className="mb-5 flex justify-center">
            <CheckCircle className="h-14 w-14 text-[#3f8a5f]" />
          </div>

          {/* TITLE */}
          <h1 className={`${lora.className} mb-2 text-2xl font-semibold text-[#1C2B22]`}>
            Application received
          </h1>

          <p className="mb-8 text-sm text-[#58646C]">
            Thank you for applying at <span className="font-semibold text-[#1C2B22]">Yattra Tutors</span>.
          </p>

          {/* INFO BOX */}
          <div className="mb-6 rounded-md border border-[#1C2B22]/10 bg-[#F7F2E9] px-6 py-5 text-left">
            <ul className="space-y-4 text-sm text-[#58646C]">
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#D79A2C]" />
                <span>
                  Your profile is currently <span className="font-semibold text-[#1C2B22]">pending</span> and not
                  public yet.
                </span>
              </li>

              <li className="flex gap-3">
                <Bell className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#D79A2C]" />
                <span>You will receive a notification once your profile is approved.</span>
              </li>

              <li className="flex gap-3">
                <UserCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#D79A2C]" />
                <span>
                  Login to the website and complete{" "}
                  <span className="font-semibold text-[#1C2B22]">100% of all required fields</span>. Your profile
                  will automatically become public after approval.
                </span>
              </li>
            </ul>
          </div>

          {/* WAIT NOTE */}
          <p className="mb-8 text-sm text-[#9AA3AB]">
            Please wait for up to <span className="font-semibold text-[#58646C]">2 days</span>. Our team may contact
            you via call or message for a demo or interview.
          </p>

          {/* BUTTON */}
          <button
            onClick={() => router.push("/")}
            className="w-full rounded-md bg-[#D79A2C] px-6 py-3 text-sm font-semibold text-[#17261D] transition-colors hover:bg-[#c4891f]"
          >
            Back to home page
          </button>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
