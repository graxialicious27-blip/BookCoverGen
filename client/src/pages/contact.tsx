import Navigation from "@/components/navigation";
import { ShoppingCart, Newspaper, MessageCircle } from "lucide-react";

export default function Contact() {
  const contactSections = [
    {
      title: "Wholesale Orders",
      subtitle: "Business partnerships and bulk distribution",
      description: "For business-related inquiries, wholesale orders, and distribution partnerships, please reach out to our logistics team.",
      email: "logistics@silentsparkprojects.com",
      icon: ShoppingCart,
      responseTime: "1-2 business days"
    },
    {
      title: "Press & Media",
      subtitle: "Media inquiries and press materials",
      description: "For press inquiries, review copies, author interviews, and media collaborations, contact our communications team.",
      email: "ink@silentsparkprojects.com",
      icon: Newspaper,
      responseTime: "2-3 business days"
    },
    {
      title: "General Questions",
      subtitle: "All other inquiries and feedback",
      description: "For general questions, feedback, submission guidelines, and all other inquiries, we'd love to hear from you.",
      email: "hello@silentsparkprojects.com",
      icon: MessageCircle,
      responseTime: "3-5 business days"
    }
  ];

  return (
    <div className="min-h-screen bg-literary-cream">
      <Navigation />
      
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-literary-dark mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-literary-gray">
              Connect with our team for wholesale inquiries and collaboration opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              {contactSections.map((section, index) => {
                const IconComponent = section.icon;
                return (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-center mb-4">
                      <div className="bg-literary-brown text-white p-3 rounded-lg mr-4">
                        <IconComponent className="text-xl h-6 w-6" />
                      </div>
                      <div>
                        <h2 className="text-xl font-heading font-semibold text-literary-dark">
                          {section.title}
                        </h2>
                        <p className="text-literary-gray">{section.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-literary-gray mb-4">
                      {section.description}
                    </p>
                    <a 
                      href={`mailto:${section.email}`} 
                      className="text-literary-brown hover:text-literary-dark font-medium transition-colors inline-flex items-center"
                    >
                      <span className="mr-2">✉</span>
                      {section.email}
                    </a>
                  </div>
                );
              })}
            </div>

            <div className="space-y-8">
              {/* Office Image */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt="Modern publishing office" 
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <h2 className="text-xl font-heading font-semibold text-literary-dark mb-4">
                  Our Mission
                </h2>
                <p className="text-literary-gray leading-relaxed">
                  Silent Spark Press is dedicated to fostering a deeper appreciation for literature by connecting timeless stories with contemporary readers through thoughtful curation and professional distribution partnerships.
                </p>
              </div>

              {/* Response Time */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-heading font-semibold text-literary-dark mb-4">
                  Response Times
                </h2>
                <div className="space-y-3">
                  {contactSections.map((section, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-literary-gray">{section.title}</span>
                      <span className="text-literary-brown font-medium">{section.responseTime}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
