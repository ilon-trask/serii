import { 
  Users, 
  Tag, 
  MessageSquare, 
  BarChart3, 
  Zap, 
  Shield,
  Calendar,
  Search
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Smart Contact Management",
    description: "Organize your LinkedIn connections with custom tags, notes, and categories for easy access."
  },
  {
    icon: Tag,
    title: "Advanced Tagging System",
    description: "Create custom tags and segments to categorize your network based on any criteria."
  },
  {
    icon: MessageSquare,
    title: "Inbox Management",
    description: "Manage all your LinkedIn conversations in one centralized, organized inbox."
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Track engagement metrics and get actionable insights about your network growth."
  },
  {
    icon: Zap,
    title: "Automation Tools",
    description: "Automate repetitive tasks and set up workflows to save time and increase efficiency."
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your data is secure with enterprise-grade encryption and privacy protection."
  },
  {
    icon: Calendar,
    title: "Follow-up Reminders",
    description: "Never miss an important follow-up with smart reminders and scheduling."
  },
  {
    icon: Search,
    title: "Powerful Search",
    description: "Find any connection instantly with advanced search and filtering capabilities."
  }
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-purple-50 rounded-full mb-4">
            <span className="text-purple-600">Features</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4">
            Everything you need to manage your LinkedIn network
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful features designed to help you build and maintain meaningful professional relationships
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="p-6 rounded-xl hover:bg-gray-50 transition-colors group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
