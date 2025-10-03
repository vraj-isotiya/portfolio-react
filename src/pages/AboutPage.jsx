import React from "react";
import SectionTitle from "../components/ui/SectionTitle";
import { experience } from "../data/projectsData.js";
import Card from "../components/ui/Card";

const AboutPage = () => {
  const stats = [
    { number: "5+", label: "Years Experience" },
    { number: "50+", label: "Projects Completed" },
    { number: "30+", label: "Happy Clients" },
    { number: "15+", label: "Awards Won" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-6">
      <div className="container mx-auto">
        <SectionTitle subtitle="Get to know me better">About Me</SectionTitle>

        {/* Bio Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">My Story</h3>
            <p className="text-gray-600 leading-relaxed">
              I'm a passionate full-stack developer with over 5 years of
              experience building scalable web applications. My journey in tech
              started with a curiosity about how things work, which quickly
              evolved into a deep love for creating digital solutions.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I specialize in modern JavaScript frameworks, particularly React
              and Node.js, and I'm always excited to learn new technologies.
              When I'm not coding, you'll find me contributing to open-source
              projects or writing technical articles.
            </p>
            <p className="text-gray-600 leading-relaxed">
              My approach combines technical expertise with a strong focus on
              user experience, ensuring that every project not only works
              flawlessly but also delights users.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
              alt="Workspace"
              className="rounded-xl shadow-2xl"
            />
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="p-8 text-center">
              <p className="text-4xl font-bold text-blue-600 mb-2">
                {stat.number}
              </p>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Experience Timeline */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Experience
          </h3>
          <div className="space-y-8 max-w-3xl mx-auto">
            {experience.map((job, index) => (
              <div
                key={index}
                className="relative pl-8 border-l-2 border-blue-600"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                <h4 className="text-xl font-bold text-gray-900">{job.title}</h4>
                <p className="text-blue-600 font-semibold">{job.company}</p>
                <p className="text-sm text-gray-500 mb-2">{job.period}</p>
                <p className="text-gray-600">{job.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
