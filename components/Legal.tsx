"use client";

import React from 'react';
import FadeIn from './FadeIn';
import { Shield, FileText, Lock } from 'lucide-react';

interface LegalProps {
  type: 'terms' | 'privacy';
}

const Legal: React.FC<LegalProps> = ({ type }) => {
  return (
    <div className="min-h-screen bg-sym-cream text-sym-dark pt-32 pb-20">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">

        <FadeIn>
          <div className="mb-16 border-b border-sym-dark/10 pb-8">
            <div className="flex items-center gap-2 text-sym-gold mb-4">
              {type === 'terms' ? <FileText size={20} /> : <Lock size={20} />}
              <span className="text-xs uppercase tracking-widest font-bold">Official Charter</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl mb-6 text-sym-dark">
              {type === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
            </h1>
            <p className="font-mono text-xs text-sym-dark/40 uppercase tracking-widest">
              Last Updated: October 14, 2024 • Version 2.1
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="prose prose-lg max-w-none font-serif text-sym-charcoal/80 prose-headings:font-sans prose-headings:text-xs prose-headings:uppercase prose-headings:tracking-widest prose-headings:text-sym-gold prose-p:mb-8 prose-p:leading-relaxed">

            {type === 'terms' ? (
              <>
                <h3>1. Acceptance of Terms</h3>
                <p>
                  By accessing Crimson ("the Society"), utilizing our digital platform, or attending our physical salons, you agree to be bound by these Terms of Service. Membership is a privilege, not a right, and may be revoked at any time by the Grandmaster Console for violation of the Charter.
                </p>

                <h3>2. Code of Conduct</h3>
                <p>
                  Members are expected to uphold the highest standards of intellectual honesty and decorum. Chatham House Rule applies to all physical gatherings unless explicitly stated otherwise. Harassment, doxxing, or the leaking of proprietary incubator data will result in immediate expulsion and forfeiture of dues.
                </p>

                <h3>3. Intellectual Property</h3>
                <p>
                  Ideas shared within the "Open Discourse" channels remain the property of the originator. However, collaborative projects within the Incubator are subject to the specific Smart Contracts signed upon initiation. The Society claims no ownership over member-generated content unless a venture partnership is formally struck.
                </p>

                <h3>4. Membership Dues</h3>
                <p>
                  Dues are billed quarterly. Failure to settle accounts within 30 days will result in suspension of digital access and physical entry privileges. All fees are non-refundable.
                </p>
              </>
            ) : (
              <>
                <h3>1. Data Collection</h3>
                <p>
                  We collect minimal data required to verify identity and facilitate connection. This includes your name, professional affiliation, and biometric data for physical access points. We do not sell member data to third parties. Ever.
                </p>

                <h3>2. The Incubator & Zero-Knowledge Proofs</h3>
                <p>
                  To protect the intellectual property of our ventures, we utilize Zero-Knowledge Proofs (ZKPs) for sensitive validations. This allows us to verify credentials or solvency without exposing the underlying raw data to our servers.
                </p>

                <h3>3. Private Communications</h3>
                <p>
                  Direct messages between members are end-to-end encrypted. The Society administration cannot read these messages. However, metadata (who spoke to whom and when) is retained for network health analytics.
                </p>

                <h3>4. Third-Party Partners</h3>
                <p>
                  Benefits provided by our luxury partners (e.g., The Mercer, Aesop) may require the sharing of your Member ID. No other personal information is shared without your explicit consent at the time of redemption.
                </p>
              </>
            )}

            <div className="mt-12 p-6 bg-sym-dark text-sym-cream rounded-sm">
              <h4 className="text-sym-gold mb-2">Legal Counsel</h4>
              <p className="text-sm opacity-70 mb-0 font-sans">
                For specific legal inquiries, please direct correspondence to the House Counsel at <a href="#" className="underline hover:text-sym-gold">legal@symposium.com</a>.
              </p>
            </div>

          </div>
        </FadeIn>

      </div>
    </div>
  );
};

export default Legal;
