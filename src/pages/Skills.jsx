import React from "react";

const skills = [
  { name: "HTML5", level: 95 },
  { name: "CSS3", level: 93 },
  { name: "JavaScript", level: 85 },
  { name: "React", level: 90 },
  { name: "Bootstrap", level: 95 },
  { name: "Tailwind CSS", level: 93 },
  { name: "React Native", level: 75 },
  { name: "Java", level: 90 },
  { name: "SQL", level: 70 },
];

const Skills = () => {
  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-20 py-20">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mt-20">My Skills</h1>
      <p className="text-[#999999] text-center mt-3 text-sm md:text-base">
        A showcase of my technical expertise across web and mobile development.
      </p>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="w-full bg-[#1A1A1A] rounded-full h-2">
              <div
                className="bg-amber-400 h-2 rounded-full"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
