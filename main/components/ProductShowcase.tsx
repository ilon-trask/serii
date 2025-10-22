import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Check } from "lucide-react";

export function ProductShowcase() {
  return (
    <section id="product" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        {/* First Row */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <div className="inline-block px-4 py-2 bg-blue-50 rounded-full mb-4">
              <span className="text-blue-600">Organization</span>
            </div>
            <h2 className="text-4xl text-gray-900 mb-6">
              Keep your entire network organized in one place
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Say goodbye to scattered contacts and missed opportunities. LeadDelta brings all your 
              LinkedIn connections together with powerful organization tools.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <div>
                  <div className="text-gray-900">Custom Tags & Labels</div>
                  <div className="text-sm text-gray-600">Categorize connections your way</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <div>
                  <div className="text-gray-900">Smart Search & Filters</div>
                  <div className="text-sm text-gray-600">Find anyone in seconds</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <div>
                  <div className="text-gray-900">Notes & Context</div>
                  <div className="text-sm text-gray-600">Remember important details</div>
                </div>
              </li>
            </ul>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5rZWRpbiUyMG5ldHdvcmslMjBjb25uZWN0aW9uc3xlbnwxfHx8fDE3NjEwNTMxMDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Network Organization"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Second Row - Reversed */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHRlYW18ZW58MXx8fHwxNzYxMDUzMTA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team Collaboration"
                className="w-full h-auto"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-block px-4 py-2 bg-purple-50 rounded-full mb-4">
              <span className="text-purple-600">Engagement</span>
            </div>
            <h2 className="text-4xl text-gray-900 mb-6">
              Build stronger relationships with better engagement
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Track conversations, set reminders, and never miss an opportunity to connect with 
              your most valuable contacts.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <div>
                  <div className="text-gray-900">Unified Inbox</div>
                  <div className="text-sm text-gray-600">All conversations in one place</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <div>
                  <div className="text-gray-900">Smart Reminders</div>
                  <div className="text-sm text-gray-600">Never forget to follow up</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <div>
                  <div className="text-gray-900">Engagement Analytics</div>
                  <div className="text-sm text-gray-600">Track your relationship growth</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
