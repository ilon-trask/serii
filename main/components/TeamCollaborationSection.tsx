import { Button } from "./ui/button";
import teamCollabImg from "../public/4739423e3043b70744482ca71ef36959ea78599b.png";
import Image from "next/image";

export function TeamCollaborationSection() {
  return (
    <section className="pb-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl text-gray-900 mb-6">
              Team Collaboration
            </h2>
            <p className="text-xl text-gray-700 mb-6">
              All your team's relationships – without the heavy lift.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Expand your network, get warm intros, and collaborate with your
              team's connections in one place.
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
                src={teamCollabImg}
                alt="Team Collaboration Interface"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
