"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Scale,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
  ArrowUpRight,
  Send,
  Award,
  Users,
  Globe,
} from "lucide-react";

// Footer links configuration
const footerLinks = {
  services: [
    { href: "/services/corporate-law", label: "Corporate Law", icon: Scale },
    { href: "/services/litigation", label: "Litigation", icon: Award },
    { href: "/services/intellectual-property", label: "IP Law", icon: Globe },
    { href: "/services/compliance", label: "Compliance", icon: Users },
  ],
  company: [
    // { href: "/about", label: "About Us" },
    { href: "/team", label: "Our Team" },
    { href: "/careers", label: "Careers" },
    { href: "/news", label: "News & Insights" },
    { href: "/case-studies", label: "Case Studies" },
  ],
  resources: [
    { href: "/legal-guides", label: "Legal Guides" },
    { href: "/blog", label: "Blog" },
    { href: "/webinars", label: "Webinars" },
    { href: "/downloads", label: "Downloads" },
    { href: "/faq", label: "FAQ" },
  ],
  legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-of-service", label: "Terms of Service" },
    { href: "/cookie-policy", label: "Cookie Policy" },
    { href: "/disclaimer", label: "Legal Disclaimer" },
  ],
};

// Social media links
const socialLinks = [
  { href: "https://twitter.com/NyayraAI", label: "Twitter", icon: Twitter },
  {
    href: "https://www.linkedin.com/company/nyayra-ai",
    label: "LinkedIn",
    icon: Linkedin,
  },
  // { href: 'https://facebook.com/NyayraAI', label: 'Facebook', icon: Facebook },
  {
    href: "https://instagram.com/NyayraAI",
    label: "Instagram",
    icon: Instagram,
  },
];

// Contact information
const contactInfo = [
  {
    icon: Phone,
    text: "+1 (555) 123-4567",
    href: "tel:+15551234567",
    label: "Call us",
  },
  {
    icon: Mail,
    text: "contact@legaltech.com",
    href: "mailto:contact@legaltech.com",
    label: "Email us",
  },
  {
    icon: MapPin,
    text: "123 Legal Street, Law City, LC 12345",
    href: "https://maps.google.com",
    label: "Visit us",
  },
];

// Statistics for credibility
const stats = [
  { number: "500+", label: "Cases Won" },
  { number: "25+", label: "Years Experience" },
  { number: "50+", label: "Expert Lawyers" },
  { number: "99%", label: "Success Rate" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = React.useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    // console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <footer className="bg-background border-t border-border relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Statistics Section */}
        <div className="py-12 border-b border-border/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Company Info - Spans 2 columns on large screens */}
            <div className="space-y-6 lg:col-span-2">
              <Link href="/" className="flex items-center space-x-2 group">
                <Scale className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                <span className="text-xl font-bold text-foreground">
                  LegalTech
                </span>
              </Link>

              <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
                Providing cutting-edge legal technology solutions and expert
                legal counsel to help businesses navigate complex legal
                landscapes with confidence and precision.
              </p>

              {/* Newsletter Signup */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                  Stay Updated
                </h4>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex space-x-2"
                >
                  <div className="flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    />
                  </div>
                  <Button type="submit" size="sm" className="px-4">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>

              {/* Social Links */}
              <div className="flex space-x-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Button
                      key={social.label}
                      variant="ghost"
                      size="sm"
                      className="h-10 w-10 p-0 hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                      asChild
                    >
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Services Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                Services
              </h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => {
                  const Icon = link.icon;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Icon className="h-3 w-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Company Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                Company
              </h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                Resources
              </h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="py-8 border-t border-border/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Ready to Get Started?
              </h3>
              <div className="space-y-3">
                {contactInfo.map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center space-x-3 group"
                    >
                      <div className="h-10 w-10 bg-muted rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider">
                          {contact.label}
                        </div>
                        {contact.href !== "#" ? (
                          <a
                            href={contact.href}
                            className="text-sm text-foreground hover:text-primary transition-colors"
                            target={
                              contact.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              contact.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                          >
                            {contact.text}
                          </a>
                        ) : (
                          <span className="text-sm text-foreground">
                            {contact.text}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center lg:text-right">
              <p className="text-muted-foreground text-sm mb-4">
                Get expert legal consultation tailored to your business needs
              </p>
              <div className="flex flex-col sm:flex-row lg:justify-end gap-3">
                <Button variant="outline" className="group">
                  <Mail className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Send Message
                </Button>
                <Button className="group">
                  <Phone className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-border py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-sm text-muted-foreground">
              © {currentYear} LegalTech. All rights reserved. | Powered by
              innovation.
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-current after:transition-all hover:after:w-full"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
