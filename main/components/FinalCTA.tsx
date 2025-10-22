import { Button } from "./ui/button";

export function FinalCTA() {
  return (
    <section className="py-20 px-4" id="download">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-3xl px-12 py-16 text-center">
          <h2 className="text-white mb-4">
            Unlock full potential of your small talk
          </h2>
          <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
            Transform your akwardnes into bulet-proof confidence
          </p>
          <div className="flex gap-4 justify-center">
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-full transition-colors">
              Google play store
            </Button>
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-full transition-colors">
              App store
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
