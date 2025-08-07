import React from 'react';
import { Users, Target, Award, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Every decision we make puts our customers health and satisfaction at the center.'
    },
    {
      icon: Award,
      title: 'Quality Guarantee',
      description: 'We only carry authentic, premium supplements from trusted brands worldwide.'
    },
    {
      icon: Target,
      title: 'Expert Guidance',
      description: 'Our team of fitness experts helps you choose the right products for your goals.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'We build a supportive community of fitness enthusiasts helping each other succeed.'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      description: 'Former Olympic athlete with 15+ years in the supplement industry.'
    },
    {
      name: 'Mike Chen',
      role: 'Head of Product',
      description: 'Certified nutritionist specializing in sports performance supplements.'
    },
    {
      name: 'Emma Davis',
      role: 'Customer Success',
      description: 'Personal trainer dedicated to helping customers achieve their fitness goals.'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl lg:text-5xl text-foreground mb-6">
            About O2 Nutrition
          </h1>
          <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto">
            O2 Nutrition is a food supplement store that offers a wide range of health and nutrition products to customers. 
            Located in Delhi India at 3 different locations, O2 Nutrition has become a popular destination for individuals 
            looking to improve their health and fitness through the use of dietary supplements across India.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-heading font-bold text-3xl text-foreground mb-6">
              Our Mission
            </h2>
            <p className="font-body text-lg text-muted-foreground mb-6">
              Founded with a vision to make premium health and nutrition supplements accessible to everyone, 
              O2 Nutrition has established itself as a trusted name in the fitness and wellness industry. 
              With three strategic locations across Delhi, we serve customers throughout India.
            </p>
            <p className="font-body text-lg text-muted-foreground">
              Our commitment to quality and customer satisfaction has made us a go-to destination for 
              fitness enthusiasts, athletes, and health-conscious individuals. We offer carefully curated 
              products from the most trusted brands, ensuring that every supplement meets our strict quality standards.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <div className="font-heading font-bold text-3xl text-primary mb-2">3</div>
              <div className="font-body text-muted-foreground">Delhi Locations</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-3xl text-primary mb-2">100+</div>
              <div className="font-body text-muted-foreground">Premium Brands</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-3xl text-primary mb-2">All India</div>
              <div className="font-body text-muted-foreground">Delivery</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-3xl text-primary mb-2">24/7</div>
              <div className="font-body text-muted-foreground">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">
              Our Values
            </h2>
            <p className="font-body text-lg text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6 space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-full flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl text-foreground">
                    {value.title}
                  </h3>
                  <p className="font-body text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl text-foreground mb-4">
            Meet Our Team
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Passionate experts dedicated to your success
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-24 h-24 mx-auto bg-gradient-primary rounded-full flex items-center justify-center">
                  <Users className="h-12 w-12 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="font-body text-primary font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="font-body text-muted-foreground">
                    {member.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Commitment Section */}
      <section className="bg-gradient-primary py-16">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h2 className="font-heading font-bold text-3xl mb-6">
            Our Commitment to You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-heading font-semibold text-xl mb-3">
                100% Authentic
              </h3>
              <p className="font-body opacity-90">
                Every product is sourced directly from authorized distributors
              </p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-xl mb-3">
                Fast Shipping
              </h3>
              <p className="font-body opacity-90">
                Free shipping on orders over ₹1500 with 24-48h delivery
              </p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-xl mb-3">
                Expert Support
              </h3>
              <p className="font-body opacity-90">
                Get personalized advice from our certified nutrition experts
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;