import {
  GraduationCap, FlaskConical, Target, HeartHandshake, Atom, BarChart3, BookOpenText,
  Award, ShieldCheck, Users, Sprout, Presentation, Monitor, Library, Trophy, Bus,
  Stethoscope, Cctv, MessageSquare, FileText, BadgeCheck, Sigma, Dna, TrendingUp,
  Briefcase, Calculator, Cog, Lightbulb, Landmark, University, School, House,
} from 'lucide-react';

// Icons referenced by name from the files in src/data/
const map = {
  GraduationCap, FlaskConical, Target, HeartHandshake, Atom, BarChart3, BookOpenText,
  Award, ShieldCheck, Users, Sprout, Presentation, Monitor, Library, Trophy, Bus,
  Stethoscope, Cctv, MessageSquare, FileText, BadgeCheck, Sigma, Dna, TrendingUp,
  Briefcase, Calculator, Cog, Lightbulb, Landmark, University, School, Home: House,
};

export default function Icon({ name, size = 24, ...rest }) {
  const C = map[name] || GraduationCap;
  return <C size={size} strokeWidth={1.75} aria-hidden="true" {...rest} />;
}

export const iconNames = Object.keys(map);
