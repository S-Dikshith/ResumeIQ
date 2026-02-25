import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { FileText, BarChart3, Lightbulb, Download, ArrowRight, CheckCircle } from "lucide-react";

const features = [
  { icon: FileText, title: "Smart Parsing", desc: "Paste any resume and get instant keyword analysis" },
  { icon: BarChart3, title: "Visual Scoring", desc: "Interactive charts show skill match breakdown" },
  { icon: Lightbulb, title: "Suggestions", desc: "Get actionable tips to improve your resume" },
  { icon: Download, title: "Download Report", desc: "Export detailed analysis as a text report" },
];

const Landing = () => {
  const { isLoggedIn } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b bg-card">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <FileText className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">ResumeIQ</span>
        </Link>
        <div className="flex gap-3">
          {isLoggedIn ? (
            <Link to="/dashboard" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg gradient-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">
              Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <>
              <Link to="/login" className="px-5 py-2.5 rounded-lg border border-border text-foreground font-medium text-sm hover:bg-muted transition-colors">
                Log In
              </Link>
              <Link to="/signup" className="px-5 py-2.5 rounded-lg gradient-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="gradient-hero flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6">
            <CheckCircle className="w-4 h-4" /> Free &amp; No Backend Required
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Screen Resumes<br />
            <span className="text-accent">Smarter & Faster</span>
          </h1>
          <p className="text-lg text-primary-foreground/70 mb-10 max-w-xl mx-auto">
            Paste a resume, pick a role, and get an instant skill-match score with visual charts, keyword highlights, and improvement suggestions.
          </p>
          <Link
            to={isLoggedIn ? "/dashboard" : "/signup"}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-accent text-accent-foreground font-semibold text-lg hover:opacity-90 transition-opacity shadow-elevated"
          >
            Get Started <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">How It Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-shadow border border-border">
                <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-6 px-6 text-center text-sm text-muted-foreground">
        © 2026 ResumeIQ. Built for static deployment.
      </footer>
    </div>
  );
};

export default Landing;
