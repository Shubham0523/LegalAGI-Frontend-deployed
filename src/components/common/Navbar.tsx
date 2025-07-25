"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
// import Image from "next/image";
import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import {
  UserButton,
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  SignOutButton,
} from "@clerk/nextjs";
import { useUser } from "@clerk/nextjs";
const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Problem", href: "#problem" },
  { name: "Solution", href: "#solution" },
  { name: "Architecture", href: "#architecture" },
  { name: "Contribute", href: "#contribute" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const user = useUser();
  // Handle scroll event to add shadow and backdrop blur
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle smooth scroll for navigation links
  const handleNavLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Adjust for navbar height
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 w-full py-4 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-900/90 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between p-2">
        {/* Logo */}
        <Link
          href="#home"
          className="font-bold text-2xl lg:text-3xl xl:text-4xl text-white"
        >
          {/* <Image src="/logo.png" alt="NyayraAI" width={100} height={50} /> */}
          NyayraAI
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-200 text-sm lg:text-lg hover:text-purple-400 transition-colors"
              onClick={(e) => handleNavLinkClick(e, link.href)}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-4">
          <SignedIn>
            <UserButton />
            <SignOutButton>
              <Button
                variant="outline"
                className="text-[#b3d0cc] border-[#515a63] hover:bg-[#3d4945] hover:text-[#d3dcdb]"
              >
                Sign Out
              </Button>
            </SignOutButton>
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <Button
                variant="ghost"
                className="text-[#b3d0cc] hover:bg-[#3d4945] hover:text-[#d3dcdb]"
              >
                Login
              </Button>
            </SignInButton>
            <SignUpButton>
              <Button className="bg-[#515a63] text-[#d3dcdb] hover:bg-[#b3d0cc] hover:text-[#2b3029]">
                Sign Up
              </Button>
            </SignUpButton>
          </SignedOut>
        </div>
        {/* CTA Button
        <div className="hidden md:block">
          <Button><a href="/login">Join Now</a></Button>
        </div> */}

        {/* Mobile Menu Button */}
        <Sheet>
          <SheetTrigger className="md:hidden">
            <Button variant="ghost" className="text-white p-0 h-10 w-10">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-slate-900 text-white">
            <div className="flex flex-col space-y-6 mt-12">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-gray-200 hover:text-purple-400"
                  onClick={(e) => {
                    handleNavLinkClick(e, link.href);
                    // Close the mobile menu after clicking a link
                    document.body.click();
                  }}
                >
                  {link.name}
                </Link>
              ))}
              <div className="">
                <SignedIn>
                  <UserButton />
                  <SignOutButton>
                    <Button
                      variant="outline"
                      className="text-[#b3d0cc] border-[#515a63] hover:bg-[#3d4945] hover:text-[#d3dcdb]"
                    >
                      Sign Out
                    </Button>
                  </SignOutButton>
                </SignedIn>
                <SignedOut>
                  <SignInButton mode="modal">
                    <Button
                      variant="ghost"
                      className="text-[#b3d0cc] hover:bg-[#3d4945] hover:text-[#d3dcdb]"
                    >
                      Login
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button className="bg-[#515a63] text-[#d3dcdb] hover:bg-[#b3d0cc] hover:text-[#2b3029]">
                      Sign Up
                    </Button>
                  </SignUpButton>
                </SignedOut>
              </div>
              <Button className="w-full mt-4">
                <a href="https://www.notion.so/Join-Project-Nyayra-LegalAGI-Help-Us-Build-India-s-Legal-AI-Infrastructure-22989a49cf368081936aced439dc809e">
                  Join Now
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
