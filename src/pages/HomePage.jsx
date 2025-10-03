import React from "react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import SectionTitle from "../components/ui/SectionTitle";
import { ExternalLink } from "lucide-react";

const HomePage = () => (
  <div className="min-h-screen">
    {/* Hero Section */}
    <section className="relative pt-32 pb-20 px-4 md:px-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-6">
              Welcome to my portfolio
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                John Doe
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              Full Stack Developer & UI/UX Enthusiast
            </p>
            <p className="text-lg text-gray-600 mb-10 max-w-2xl">
              I craft beautiful, functional web experiences that solve real
              problems. Specialized in React, Node.js, and modern web
              technologies.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Button variant="primary">
                View My Work
                <ExternalLink size={18} />
              </Button>
              <Button variant="outline">Download CV</Button>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 absolute -top-4 -left-4 animate-pulse"></div>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                alt="Profile"
                className="w-80 h-80 rounded-full object-cover shadow-2xl relative z-10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Skills Section */}
    <section className="py-20 px-4 md:px-6 bg-white">
      <div className="container mx-auto">
        <SectionTitle subtitle="Technologies I work with">
          My Expertise
        </SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "JavaScript",
            "React",
            "Node.js",
            "TypeScript",
            "MongoDB",
            "Tailwind CSS",
            "HTML",
            "CSS",
          ].map((skill) => (
            <Card
              key={skill}
              className="p-6 text-center hover:scale-105 transition-transform"
            >
              <p className="text-lg font-semibold text-gray-800">{skill}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default HomePage;
