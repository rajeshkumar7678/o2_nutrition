import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Our Store',
      details: ['Multiple Locations in Delhi', 'New Delhi, India', 'Serving All India']
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91-XXXX-XXXX-XX', 'WhatsApp: +91-XXXX-XXXX-XX']
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['support@o2nutrition.com', 'orders@o2nutrition.com']
    },
    {
      icon: Clock,
      title: 'Store Hours',
      details: ['Mon-Fri: 9:00 AM - 8:00 PM', 'Sat: 10:00 AM - 6:00 PM', 'Sun: 12:00 PM - 5:00 PM']
    }
  ];

  const subjects = [
    'General Inquiry',
    'Product Question',
    'Order Support',
    'Shipping Issue',
    'Return/Exchange',
    'Technical Support',
    'Partnership Inquiry',
    'Other'
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl lg:text-5xl text-foreground mb-6">
            Contact Us
          </h1>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions? We're here to help! Reach out to our friendly team for expert advice 
            on supplements, orders, or anything else you need.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6">
                Get in Touch
              </h2>
              <p className="font-body text-muted-foreground mb-8">
                Our team of nutrition experts is ready to help you achieve your fitness goals.
              </p>
            </div>

            {contactInfo.map((item, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shrink-0">
                      <item.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                        {item.title}
                      </h3>
                      {item.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="font-body text-muted-foreground">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading font-bold text-2xl">
                  Send Us a Message
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Select value={formData.subject} onValueChange={(value) => handleInputChange('subject', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map((subject) => (
                          <SelectItem key={subject} value={subject}>
                            {subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us how we can help you..."
                      required
                    />
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary-hover">
                    <Send className="h-5 w-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-lg text-muted-foreground">
              Quick answers to common questions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  How fast is shipping?
                </h3>
                <p className="font-body text-muted-foreground">
                  We offer free shipping on orders over ₹1500 with delivery within 24-48 hours. 
                  Express shipping options are also available.
                </p>
              </div>
              
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  Are your products authentic?
                </h3>
                <p className="font-body text-muted-foreground">
                  Yes! We source all products directly from authorized distributors and 
                  guarantee 100% authenticity.
                </p>
              </div>
              
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  What's your return policy?
                </h3>
                <p className="font-body text-muted-foreground">
                  We offer a 30-day return policy for unopened products. 
                  Customer satisfaction is our top priority.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  Do you offer nutrition advice?
                </h3>
                <p className="font-body text-muted-foreground">
                  Our team includes certified nutritionists who can help you choose 
                  the right supplements for your goals.
                </p>
              </div>
              
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  Can I track my order?
                </h3>
                <p className="font-body text-muted-foreground">
                  Yes! You'll receive tracking information via email once your 
                  order ships. You can also track orders on our website.
                </p>
              </div>
              
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  Do you offer bulk discounts?
                </h3>
                <p className="font-body text-muted-foreground">
                  We offer special pricing for bulk orders and gym partnerships. 
                  Contact our sales team for details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;






