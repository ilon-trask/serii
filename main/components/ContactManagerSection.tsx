import { Button } from "./ui/button";
import contactManagerImg from "../public/32f88c448d2450482fd4825b1b55fbcc0b709298.png";
import Image from "next/image";

export function ContactManagerSection() {
  return (
    <section className="pt-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl text-gray-900 mb-6">
              Contact Manager
            </h2>
            <p className="text-xl text-gray-700 mb-6">
              LinkedIn CRM users actually enjoy.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Segment and organize your entire LinkedIn network with tags,
              notes, tasks, and reminders.
            </p>
            <Button
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 rounded-full px-8"
            >
              Learn more
            </Button>
          </div>

          {/* Right Content - Product Screenshot */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={contactManagerImg}
                alt="Contact Manager Interface"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
