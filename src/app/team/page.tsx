import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { TeamCard } from "@/components/team/TeamCard";
import { getTeam } from "@/lib/content";
import { EBOARD_APPLY_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Team - MHC++",
  description: "Meet the MHC++ executive board, the students who run the inter-CUNY CS club.",
};

// Open eboard roles for the next term. Leave empty to hide the list.
const openRoles: string[] = [];

export default async function TeamPage() {
  const team = await getTeam();

  return (
    <>
      <PageHeader
        label="Team"
        title="The people behind MHC++."
        lead="Our executive board:"
        rest="students from across CUNY who organize events, run the community, and keep the club going."
      />

      <section className="border-t border-line">
        <Container className="py-section">
          {team.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m) => (
                <TeamCard key={m.slug} member={m} />
              ))}
            </div>
          ) : (
            <p className="card p-6 text-fg-2">Team profiles coming soon.</p>
          )}
        </Container>
      </section>

      <section aria-labelledby="apply-eboard" className="border-t border-line">
        <Container className="py-section">
          <div className="intro-grid">
            <p className="label pt-3">Get involved</p>
            <div className="min-w-0">
              <h2 id="apply-eboard" className="h-section">
                Join the eboard
              </h2>
              <p className="body mt-6 max-w-[60ch]">
                Applications are open for Spring 2027. We’re looking for motivated students to
                help plan and execute our events. Whether you’re into graphic design, or event
                planning, we’d love for you to join the team.
              </p>

              {openRoles.length > 0 && (
                <ul className="mt-[clamp(32px,4vw,48px)] max-w-[60ch] border-t border-line">
                  {openRoles.map((role) => (
                    <li
                      key={role}
                      className="border-b border-line py-5 font-heading text-[clamp(20px,2vw,24px)] font-semibold leading-none tracking-[-0.03em] text-fg"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
              )}

              <a
                href={EBOARD_APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn-lg mt-10"
              >
                Apply to the eboard →
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
