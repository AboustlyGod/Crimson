"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FadeIn from "./FadeIn";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";

const ApplicationWizard: React.FC = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    linkedin: '',
    opinion: '',
    obsession: '',
    reference: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const totalSteps = 4;

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    else router.push('/');
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCompleted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  // Input Component for consistent styling
  const InputGroup = ({ label, value, onChange, placeholder, type = "text", autoFocus = false }: any) => (
    <div className="group relative mb-8">
      <label className="block text-xs uppercase tracking-widest text-sym-dark/50 mb-2 transition-colors group-focus-within:text-sym-gold font-bold">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className="w-full bg-sym-dark/5 border-b-2 border-sym-dark/10 py-4 px-4 text-xl md:text-2xl font-serif text-sym-dark placeholder:text-sym-dark/20 focus:outline-none focus:border-sym-gold focus:bg-white transition-all duration-300 rounded-t-sm"
        />
        {/* Animated Glow Line */}
        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-sym-gold transition-all duration-500 ease-out group-focus-within:w-full shadow-[0_0_10px_#c5a059]"></div>
      </div>
    </div>
  );

  const TextAreaGroup = ({ label, value, onChange, placeholder, rows = 4, autoFocus = false }: any) => (
    <div className="group relative mb-10">
      <label className="block text-sm font-serif italic text-sym-dark/80 mb-4 transition-colors group-focus-within:text-sym-gold">
        {label}
      </label>
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          autoFocus={autoFocus}
          className="w-full bg-sym-dark/5 border-l-4 border-sym-dark/10 pl-6 py-4 text-lg md:text-xl font-light text-sym-dark placeholder:text-sym-dark/20 focus:outline-none focus:border-sym-gold focus:bg-white transition-all duration-300 rounded-r-sm resize-none"
        />
        <div className="absolute top-0 left-0 w-1 h-0 bg-sym-gold transition-all duration-500 group-focus-within:h-full shadow-[0_0_10px_#c5a059]"></div>
      </div>
    </div>
  );

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-sym-cream text-sym-dark flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-700">
        <div className="w-24 h-24 border-2 border-sym-gold rounded-full flex items-center justify-center mx-auto mb-8 text-sym-gold relative">
          <div className="absolute inset-0 rounded-full bg-sym-gold/10 animate-ping"></div>
          <Check size={48} />
        </div>
        <h2 className="font-serif text-4xl md:text-5xl mb-6">Application Received</h2>
        <p className="font-light text-xl max-w-md mx-auto mb-10 text-sym-charcoal/80 leading-relaxed">
          Your candidacy is now under review by the committee. We appreciate your patience as we deliberate on the texture of your mind.
        </p>
        <button
          onClick={() => router.push('/')}
          className="px-8 py-3 bg-sym-dark text-sym-cream text-xs uppercase tracking-widest hover:bg-sym-gold hover:text-sym-dark transition-all duration-300"
        >
          Return to Society
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sym-cream text-sym-dark pt-24 pb-32 relative bg-grain bg-repeat">
      {/* Progress Bar */}
      <div className="fixed top-[80px] left-0 w-full h-1 bg-sym-dark/5 z-40">
        <div
          className="h-full bg-sym-gold transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_0_10px_#c5a059]"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        ></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-3xl">

        {/* Header */}
        <FadeIn className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sym-gold mb-2">
              <Sparkles size={14} className="animate-spin-slow" />
              <span className="text-xs uppercase tracking-[0.2em] font-bold">The Examination</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-sym-dark">
              {step === 1 && "Identity"}
              {step === 2 && "The Vetting"}
              {step === 3 && "Endorsements"}
              {step === 4 && "Final Review"}
            </h1>
          </div>
          <span className="font-mono text-xs text-sym-dark/40 bg-sym-dark/5 px-3 py-1 rounded-full">Step {step} of {totalSteps}</span>
        </FadeIn>

        {/* Form Content Container */}
        <div className="min-h-[400px]">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
              <InputGroup
                label="Full Name"
                value={formData.name}
                onChange={(v: string) => handleChange('name', v)}
                placeholder="e.g. Alexander Vane"
                autoFocus={true}
              />
              <InputGroup
                label="Current Role & Organization"
                value={formData.role}
                onChange={(v: string) => handleChange('role', v)}
                placeholder="e.g. Lead Architect, Studio 4"
              />
              <InputGroup
                label="LinkedIn / Portfolio URL"
                value={formData.linkedin}
                onChange={(v: string) => handleChange('linkedin', v)}
                placeholder="linkedin.com/in/..."
                type="url"
              />
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
              <TextAreaGroup
                label="What is the most controversial opinion you hold?"
                value={formData.opinion}
                onChange={(v: string) => handleChange('opinion', v)}
                placeholder="Elaborate freely..."
                autoFocus={true}
              />
              <TextAreaGroup
                label="Describe a problem you are obsessed with solving."
                value={formData.obsession}
                onChange={(v: string) => handleChange('obsession', v)}
                placeholder="The more specific, the better..."
              />
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
              <p className="text-lg font-light text-sym-dark/70 mb-10 border-l-2 border-sym-gold pl-4">
                Access is often granted through the trust of existing fellows. If you are known to a member, please state their name. This is optional but weighted.
              </p>
              <InputGroup
                label="Endorsing Member (Optional)"
                value={formData.reference}
                onChange={(v: string) => handleChange('reference', v)}
                placeholder="Member Name"
                autoFocus={true}
              />
            </div>
          )}

          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
              <div className="border border-sym-dark/10 p-8 md:p-12 bg-white shadow-xl rotate-1 transition-transform hover:rotate-0 duration-500">
                <h3 className="font-serif text-2xl mb-6 text-sym-dark border-b border-sym-dark/10 pb-4">Application Summary</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-sym-dark/40 mb-1 font-bold">Name</span>
                    <span className="block text-xl font-serif">{formData.name || "—"}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-sym-dark/40 mb-1 font-bold">Role</span>
                    <span className="block text-xl font-serif">{formData.role || "—"}</span>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-sym-dark/40 mb-2 font-bold">Controversial Opinion</span>
                    <p className="font-light text-sym-dark/80 italic text-lg leading-relaxed bg-sym-cream/50 p-4 border-l-2 border-sym-dark/20">"{formData.opinion || "—"}"</p>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-sym-dark/40 mb-2 font-bold">Obsession</span>
                    <p className="font-light text-sym-dark/80 italic text-lg leading-relaxed bg-sym-cream/50 p-4 border-l-2 border-sym-dark/20">"{formData.obsession || "—"}"</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Mobile Actions / Desktop Actions */}
        <div className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-lg border-t border-sym-dark/10 p-4 md:static md:bg-transparent md:border-none md:p-0 z-30 mt-12">
          <div className="container mx-auto max-w-3xl flex justify-between items-center">
            <button
              onClick={prevStep}
              className="group flex items-center gap-2 text-xs uppercase tracking-widest text-sym-dark/40 hover:text-sym-dark transition-colors px-4 py-2"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              {step === 1 ? 'Cancel' : 'Back'}
            </button>

            {step < totalSteps ? (
              <button
                onClick={nextStep}
                className="btn-shine bg-sym-dark text-sym-cream px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-sym-gold hover:text-sym-dark transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-sym-gold/50 transform hover:-translate-y-1"
              >
                Next Step
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-shine bg-sym-gold text-sym-dark px-10 py-4 text-xs uppercase tracking-widest font-bold hover:bg-sym-dark hover:text-sym-gold transition-all duration-300 flex items-center gap-3 shadow-xl hover:shadow-sym-gold/50 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
                {!isSubmitting && <Check size={16} />}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ApplicationWizard;
