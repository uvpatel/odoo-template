import Image from "next/image";
import { DashboardPageLayout } from "@/components/dashboard/dashboard-page-layout";

type TeamMember = {
  id: number;
  name: string;
  designation: string;
  image: string;
  bio: string;
  tag: string;
};

export default async function TeamShowcase() {
  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Urvil Patel",
      designation: "The Founder",
      image:
        "https://www.image2url.com/r2/default/images/1778320414754-93ecbe0d-21fb-4f5f-b2d6-a15853f4feac.jpeg",
      bio: "I don't just write code - I design systems that think, scale, and evolve. Every function I create is a decision, every architecture a strategy, and every bug a puzzle waiting to be understood. Technology is my language, logic is my mindset, and building is my instinct.",
      tag: "Founder",
    },
    {
        id: 3,
        name: "Darshan Ajudiya",
        designation: "CTO & Supporter",
        image:
        "https://www.image2url.com/r2/default/images/1778320325126-80dad7fc-8c70-40c9-b9e6-461b6a96d710.jpeg",
        bio: "Drives the technical direction of the team while backing product growth with practical engineering decisions.",
        tag: "Technology",
    },
    {
        id: 4,
      name: "Viveksinh Chavda",
      designation: "CFO | Investor",
      image:
        "https://www.image2url.com/r2/default/images/1778389958144-0d23df13-fe82-4f71-8502-70499d883873.jpeg",
        bio: "Supports the company with financial discipline and investor perspective, helping every bet stay grounded in strategy.",
      tag: "Finance",
    },
    {
        id: 5,
        name: "Krish Ramani",
        designation: "Co-Founder & Supporter",
        image:
        "https://www.image2url.com/r2/default/images/1778320490480-db71ec47-46b8-470b-b9d3-c0718a5b27a9.jpeg",
        bio: "Strengthens the foundation of the team through partnership, support, and a strong belief in the mission being built.",
        tag: "Support",
    },
    {
        id: 6,
        name: "Krish Koyani",
        designation: "",
        image:
        "https://www.image2url.com/r2/default/images/1778390007483-05167c4b-da96-402b-b08f-3245284f6555.jpeg",
        bio: "Shapes product direction with an investor mindset, balancing user value, market fit, and long-term growth.",
        tag: "Product",
    },
    {
      id: 2,
      name: "Ujjwal Patel",
      designation: "CEO",
      image:
        "https://www.image2url.com/r2/default/images/1778320368689-769149bb-4f8b-422d-a583-d14f4a9f5b51.jpeg",
      bio: "Leads the company with clarity and momentum, turning long-term vision into focused execution across the business.",
      tag: "Leadership",
    },
  ];

  return (
    <DashboardPageLayout
      eyebrow="Meet the team"
      title="Team & Leadership"
      description="Meet the founders, operators, and supporters moving our mission forward with design, technology, and conviction."
    >
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {teamMembers.map((member) => (
          <article key={member.id} className="group space-y-4">
            <div className="overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--surface-hover)]">
              <Image
                src={member.image}
                alt={member.name}
                width={480}
                height={560}
                unoptimized
                className="aspect-[1.08/1] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="type-section-title text-[var(--ink)]">
                    {member.name}
                  </h2>
                  <p className="type-secondary text-[var(--muted)]">
                    {member.designation}
                  </p>
                </div>
                <span className="rounded-full border border-[var(--rule)] bg-[var(--surface-hover)] px-3 py-1 type-eyebrow text-[var(--muted)]">
                  {member.tag}
                </span>
              </div>
              <p className="type-body text-[var(--muted)]">
                {member.bio}
              </p>
            </div>
          </article>
        ))}
      </div>
    </DashboardPageLayout>
  );
}