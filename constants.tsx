
import React from 'react';
import { LayoutDashboard, BrainCircuit, Users, Trophy, Code2, ClipboardCheck } from 'lucide-react';
import { Experience, Education, Reference, Service } from './types';

export const COACHING_EXP: Experience[] = [
  {
    role: "Men's 1st Assistant Soccer Coach",
    organization: "Florida Atlantic University (NCAA D1)",
    period: "August 2025 – Present",
    description: [
      "Second Assistant Coach behind Head Coach Joey Worthen.",
      "Manage day-to-day operations and game day logistics.",
      "Lead Game Film review and tactical breakdown.",
      "Recruitment coordinator and player data analysis.",
      "Organize team meals and off-field activities."
    ],
    type: 'coaching'
  },
  {
    role: "Men's 1st Assistant Soccer Coach",
    organization: "Palm Beach Atlantic University (NCAA D2)",
    period: "August 2023 – May 2025",
    description: [
      "Assisted with daily operations and practice planning.",
      "Led recruiting efforts and player identification.",
      "Managed social media strategy for the program.",
      "Coordinated game film and tactical preparation."
    ],
    type: 'coaching'
  }
];

export const PLAYING_EXP: Experience[] = [
  {
    role: "USL League 2 Player / Team Captain",
    organization: "Charlotte Independence (USA)",
    period: "May 2022 – July 2022",
    description: ["Trained with Professional First Team (USL 1) all summer.", "Captain of USL 2 side."],
    type: 'playing'
  },
  {
    role: "US Open Cup Player",
    organization: "Des Moines Menace (USA)",
    period: "2022",
    description: ["Competed in the prestigious Lamar Hunt U.S. Open Cup."],
    type: 'playing'
  },
  {
    role: "NCAA D2 Scholar-Athlete",
    organization: "Wingate University (USA)",
    period: "August 2017 – December 2020",
    description: ["36 appearances, Team Captain (2018).", "2017 Conference Champions & Tournament Champions."],
    type: 'playing'
  },
  {
    role: "Academy Prospect",
    organization: "Oxford United (UK)",
    period: "2005 – 2012",
    description: ["Developed through the professional youth system in English Football League 1."],
    type: 'playing'
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Master of Science in Business Data Analytics",
    school: "Florida Atlantic University",
    period: "Exp. May 2027"
  },
  {
    degree: "Master of Science in Organizational Behavior & Ethics",
    school: "Palm Beach Atlantic University",
    period: "Graduated May 2024"
  },
  {
    degree: "Bachelor of Science in Sports Management",
    school: "Wingate University",
    period: "Graduated December 2020"
  }
];

export const SERVICES: Service[] = [
  {
    title: "Automated Scouting Systems",
    description: "Custom AI workflows to filter and rank recruits using automated data scraping and video indexing.",
    icon: <BrainCircuit className="w-8 h-8 text-blue-500" />
  },
  {
    title: "Tactical Film Analysis",
    description: "Workflows to automate the tagging and breakdown of match footage for rapid coach review.",
    icon: <LayoutDashboard className="w-8 h-8 text-blue-500" />
  },
  {
    title: "Org Behavioral Dynamics",
    description: "Applying master-level organizational ethics to foster high-performance locker room cultures.",
    icon: <Users className="w-8 h-8 text-blue-500" />
  }
];

export const REFERENCES: Reference[] = [
  { name: "Joey Worthen", title: "Head Coach, FAU (NCAA D1)", phone: "(801) 918-6772" },
  { name: "Brian MacMahon", title: "Ex Head Coach, PBA (NCAA D2)", phone: "(704) 962-9411" },
  { name: "Gary Hamill", title: "Head Coach, Wingate (NCAA D2)", phone: "(704) 962-9411" }
];
