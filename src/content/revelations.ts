export type Revelation = {
  number: string;
  title: string;
  summary: string;
  scripture: string;
  notes: { heading: string; body: string }[];
};

const makeRevelation = (number: string, summary: string): Revelation => ({
  number,
  title: `Revelation ${Number(number)}: [Title Placeholder]`,
  summary,
  scripture: "Scripture reference placeholder",
  notes: [
    {
      heading: "The revelation",
      body: "The central teaching and its meaning will be added here.",
    },
    {
      heading: "Scripture focus",
      body: "Supporting scripture and teaching notes will be added here.",
    },
    {
      heading: "For reflection",
      body: "A reflection prompt to help put this teaching into practice will appear here.",
    },
  ],
});

export const REVELATIONS: Revelation[] = [
  makeRevelation("01", "Overview of this core teaching."),
  makeRevelation("02", "Brief notes for deeper reflection."),
  makeRevelation("03", "Teaching points and scripture context."),
  makeRevelation("04", "A practical reflection guide."),
  makeRevelation("05", "Key ideas for everyday faith."),
];