"use client";

import { useState } from "react";
import { LanguageProvider } from "@/i18n/LanguageContext";
import type { AuditPackageOption } from "@/lib/submitAudit";
import { AuditModal } from "./AuditModal";
import { BentoAuditSection } from "./BentoAuditSection";
import { BrandCalloutSection } from "./BrandCalloutSection";
import { ChecklistBenefitsSection } from "./ChecklistBenefitsSection";
import { EcosystemStrip } from "./EcosystemStrip";
import { FaqSection, Footer } from "./FaqAndFooter";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { OrbitDeliverablesSection } from "./OrbitDeliverablesSection";
import { PricingSection } from "./PricingSection";

export function ShortlistLanding() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<AuditPackageOption>(
    "Free 2-Gap Teaser Audit ($0)"
  );

  const openModalWithPackage = (pkg: AuditPackageOption) => {
    setSelectedPackage(pkg);
    setModalOpen(true);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#06030F] text-white">
        <Navbar
          onOpenAudit={() =>
            openModalWithPackage("Free 2-Gap Teaser Audit ($0)")
          }
        />

        <main>
          <HeroSection
            onOpenAudit={() =>
              openModalWithPackage("Free 2-Gap Teaser Audit ($0)")
            }
          />

          <EcosystemStrip />

          <BentoAuditSection />

          <OrbitDeliverablesSection
            onOpenAudit={() =>
              openModalWithPackage("Free 2-Gap Teaser Audit ($0)")
            }
          />

          <ChecklistBenefitsSection />

          <BrandCalloutSection
            onOpenTeaser={() =>
              openModalWithPackage("Free 2-Gap Teaser Audit ($0)")
            }
          />

          <PricingSection onSelectPackage={openModalWithPackage} />

          <FaqSection />
        </main>

        <Footer
          onOpenAudit={() =>
            openModalWithPackage("Free 2-Gap Teaser Audit ($0)")
          }
        />

        <AuditModal
          isOpen={modalOpen}
          packageOption={selectedPackage}
          onPackageChange={setSelectedPackage}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </LanguageProvider>
  );
}
