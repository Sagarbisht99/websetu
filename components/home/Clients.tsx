import SectionHeading from "@/components/ui/SectionHeading";
import { clients, clientsData } from "@/lib/site";

const marqueeItems = [...clients, ...clients, ...clients];

function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="clients-group" aria-hidden={hidden ? "true" : undefined}>
      {marqueeItems.map((client, index) => {
        const duplicate = index >= clients.length;

        return (
          <div
            key={`${client.name}-${index}`}
            className="client-logo-card"
            aria-hidden={hidden || duplicate ? "true" : undefined}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={client.logo}
              alt={hidden || duplicate ? "" : `${client.name} logo`}
              loading="lazy"
              decoding="async"
            />
          </div>
        );
      })}
    </div>
  );
}

export default function Clients() {
  return (
    <section
      id="clients"
      className="py-14 lg:py-16 bg-slate-50 border-y border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <SectionHeading
            eyebrow={clientsData.eyebrow}
            title={clientsData.title}
            intro={clientsData.intro}
          />
        </div>
      </div>

      <div className="clients-marquee mt-10" aria-label="Our clients">
        <div className="clients-track">
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </div>
    </section>
  );
}
