import { Button } from "./ui/button";
import enrichmentImg from "../public/4739423e3043b70744482ca71ef36959ea78599b.png";
import Image from "next/image";

export function EnrichmentSection() {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Product Screenshot */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={enrichmentImg}
                alt="Seamless Enrichment Interface"
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl lg:text-5xl text-gray-900 mb-6">
              Seamless Enrichment
            </h2>
            <p className="text-xl text-gray-700 mb-6">
              Fresh contact data without leaving the app.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Find business & personal emails and phone numbers in one click.
              Credit-based, pay-as-you-go.
            </p>
            <Button
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 rounded-full px-8"
            >
              Learn more
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
