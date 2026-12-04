import Container from "../Container";

// The three-column row under the opening.
const areas = [
  {
    title: "AI applications",
    text: "Question answering over documents, a physics tutor and research agents, built with language models, retrieval and ontologies.",
  },
  {
    title: "Digitalisation",
    text: "Software in place of manual steps. InfraRadar collects its data automatically. At ABiQ I documented the move from an old system to a new one, with the dev team.",
  },
  {
    title: "Project delivery",
    text: "I coordinated 8 partner institutions on an EU-funded programme and organised an exchange event for 200+ participants.",
  },
];

export default function Focus() {
  return (
    <Container as="section" className="pb-20">
      <div className="flex flex-wrap gap-8 border-t border-rule pt-8">
        {areas.map((area) => (
          <div key={area.title} className="min-w-0 flex-[1_1_280px]">
            <h2 className="text-[22px] font-[650] leading-snug">
              {area.title}
            </h2>
            <p className="mt-2.5 text-base text-ink-soft">{area.text}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}
