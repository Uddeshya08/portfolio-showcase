import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ReviewsSection from "@/components/ReviewsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { MotionConfig } from "framer-motion";
export default function Index() {
    return <MotionConfig reducedMotion="user"><Navbar /><main id="main" tabIndex={-1}><HeroSection /><ProjectsSection /><SkillsSection /><AboutSection /><ReviewsSection /><ContactSection /></main></MotionConfig>;
}
