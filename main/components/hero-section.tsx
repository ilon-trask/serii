import { Button } from "@/components/ui/button";
import { AudioWaveform as Waveform } from "lucide-react";
import FirstPerson from "../public/first-person.png";
import Image from "next/image";

function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Gradient Background */}

      <div className="max-w-6xl mx-auto">
        {/* Large circular background element */}
        <div className="absolute right-0 top-1/2 h-[600px] w-[600px] -translate-y-1/2 translate-x-1/4 rounded-full bg-gradient-to-br from-cyan-200/40 to-blue-300/40 blur-3xl" />

        <div className="container relative mx-auto px-6 py-16 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left Column - Text Content */}
            <div className="space-y-6">
              <h1 className="text-balance text-4xl leading-tight tracking-tight md:text-4xl lg:text-5xl">
                Small talk AI teacher
              </h1>
              <p className="text-pretty text-md leading-relaxed text-foreground/80 md:text-lg">
                Learn how to small talk with AI and become a confident speaker.
                Perfect job interviews, career growth, and everyday
                conversations.
              </p>
              <Button
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700 rounded-full px-8 py-6 text-lg my-6"
              >
                Start now
              </Button>
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Free 14-day trial</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>

            {/* Right Column - Image with Floating Elements */}
            <div className="relative flex items-center justify-center">
              {/* Main circular container */}
              <div className="relative h-[600px] w-[600px]">
                {/* Large circle background */}
                {/* <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-300/60 to-blue-400/60" /> */}
                <div className="absolute inset-0" />

                {/* Student Image */}
                <div className="absolute inset-8 overflow-hidden ">
                  <Image
                    src={FirstPerson}
                    alt="Student with blue beanie"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Floating Badge - AI */}
                <div className="absolute left-24 top-16 animate-float rounded-2xl bg-white px-6 py-3 shadow-lg">
                  <span className="text-2xl font-bold text-blue-600">AI</span>
                </div>

                {/* Floating Badge - IELTS */}
                <div className="absolute right-8 top-12 animate-float rounded-2xl bg-white px-6 py-3 shadow-lg animation-delay-1000">
                  <span className="text-2xl font-bold italic">IELTS</span>
                </div>

                {/* Floating Badge - C1 Advanced */}
                <div className="absolute bottom-32 right-4 animate-float rounded-2xl bg-blue-600 px-6 py-4 shadow-lg animation-delay-2000">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">C1</div>
                    <div className="text-xs font-medium text-white">
                      Advanced
                    </div>
                  </div>
                </div>

                {/* Floating Badge - Waveform */}
                <div className="absolute bottom-48 left-8 animate-float rounded-2xl bg-white p-4 shadow-lg animation-delay-1500">
                  <Waveform className="h-8 w-8" />
                </div>

                {/* Testimonial Card */}
                {/* <Card className="absolute -bottom-8 left-1/2 w-[90%] -translate-x-1/2 bg-white p-6 shadow-xl">
                  <p className="text-center text-sm text-muted-foreground">
                    Phuong, Student from Vietnam
                  </p>
                  <p className="text-center text-base font-semibold">
                    Achieved 8.0 Band in IELTS Exam
                  </p>
                </Card> */}
              </div>
            </div>
          </div>
        </div>

        <style>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-1500 {
          animation-delay: 1.5s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
      </div>
    </section>
  );
}

export default HeroSection;
