import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  TodoList,
  useHostTheme,
} from "cursor/canvas";

const changedAreaRows = [
  [
    "Site shell and navigation",
    "App, Navigation, Hero, Footer",
    "One-page flow with fixed navigation, hero CTAs, and social footer",
    "Medium",
  ],
  [
    "Poetry browsing experience",
    "EmotionalRooms, ThoughtOfTheNight, PoetryArchive, content",
    "37 poems across 6 rooms, wheel/swipe archive, room filters, full-poem modal",
    "High",
  ],
  [
    "Shop request funnel",
    "Shop, CustomPoemForm, CardsRequestForm",
    "Two request paths wired to Formspree with conditional form rendering",
    "High",
  ],
  [
    "Atmospheric visual layer",
    "index.css, MagicalCursorLight, FilmGrain, Tailwind theme",
    "Cursor-reactive botanicals, grain overlay, hover text effects, custom palette",
    "Medium",
  ],
  [
    "Build and project setup",
    "package.json, Vite, TypeScript, Tailwind",
    "Vite React app with build script, no dedicated lint script present",
    "Low",
  ],
];

const riskRows = [
  [
    "Conversion path",
    "High",
    "Hero custom-poem CTA points at #request, but that element only exists after a shop request type is opened.",
    "Test whether a first-time visitor can reach the poem form from the hero without first scrolling to Shop.",
  ],
  [
    "Form routing",
    "High",
    "Custom poem and card forms use the same Formspree form id; Cards adds request_type, Custom Poems relies on subject.",
    "Confirm Formspree inbox rules, required fields, error states, and success copy for both flows.",
  ],
  [
    "Archive interaction",
    "Medium",
    "The archive coordinates wheel locking, horizontal scrolling, filters, keyboard activation, and a body-locking modal.",
    "Smoke test mouse wheel, trackpad, keyboard, touch, modal close, and scroll restoration.",
  ],
  [
    "Visual accessibility",
    "Medium",
    "Hover text effects use clipping and text-fill changes while overlays sit above the page.",
    "Check readable contrast, focus visibility, selection behavior, reduced motion, and coarse pointer behavior.",
  ],
  [
    "Content integrity",
    "Medium",
    "Large inline poem data drives filters, excerpts, full modal text, and Thought of the Night.",
    "Verify room labels match filters and that long poems do not break mobile or modal scrolling.",
  ],
];

const verificationItems = [
  {
    id: "build",
    content: "Run npm run build and confirm TypeScript plus Vite pass.",
    status: "pending" as const,
  },
  {
    id: "routing",
    content: "Open the page and exercise nav anchors: Rooms, Archive, About, Shop.",
    status: "pending" as const,
  },
  {
    id: "hero-cta",
    content: "Verify the hero Request a Custom Poem CTA lands on a usable form.",
    status: "pending" as const,
  },
  {
    id: "archive",
    content: "Test archive filters, next/previous controls, wheel navigation, and full-poem modal close.",
    status: "pending" as const,
  },
  {
    id: "forms",
    content: "Submit both request forms with validation errors and a successful Formspree test path.",
    status: "pending" as const,
  },
  {
    id: "responsive",
    content: "Review mobile menu, shop cards, forms, and poem modal at narrow widths.",
    status: "pending" as const,
  },
  {
    id: "accessibility",
    content: "Check keyboard focus, reduced motion, coarse pointer behavior, and overlay readability.",
    status: "pending" as const,
  },
];

const focusItems = [
  {
    priority: "P0",
    title: "Prove the request funnel works from the hero",
    detail:
      "The most user-facing risk is that #request is conditionally rendered inside Shop, so the hero CTA may not take visitors to a form on first click.",
    tone: "deleted" as const,
  },
  {
    priority: "P1",
    title: "Separate and verify Formspree intake",
    detail:
      "Both request components post to mredzkyq; reviewers should ensure poem and card submissions stay distinguishable and deliverable.",
    tone: "warning" as const,
  },
  {
    priority: "P1",
    title: "Stress the archive interaction model",
    detail:
      "PoetryArchive is the richest component: custom wheel handling, active-card math, modal body locking, and reduced-motion branches all need manual coverage.",
    tone: "warning" as const,
  },
  {
    priority: "P2",
    title: "Review atmospheric effects for readability",
    detail:
      "The page uses fixed overlays, text clipping, gradients, shadows, and custom cursor state. Confirm the mood does not hide content or focus.",
    tone: "info" as const,
  },
];

export default function EuphoricLiteraturePrReviewBoard() {
  const theme = useHostTheme();

  return (
    <Stack gap={22}>
      <Grid columns="1.5fr 1fr" gap={18}>
        <Stack gap={8}>
          <H1>Euphoric Literature PR Review Board</H1>
          <Text tone="secondary">
            Review artifact for the current website workspace: a Vite React poetry
            brand site with a large interactive archive, atmospheric motion, and
            Formspree-backed custom poem and card request flows.
          </Text>
          <Row gap={8} wrap>
            <Pill active tone="success">
              git diff clean
            </Pill>
            <Pill tone="info">React + Vite</Pill>
            <Pill tone="warning">manual form QA needed</Pill>
          </Row>
        </Stack>

        <Card>
          <CardHeader>Current PR Snapshot</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text>
                Git status, diff, and recent log commands returned no changed
                files or commit lines in this workspace. This board treats the
                present website implementation as the review surface.
              </Text>
              <Text tone="secondary" size="small">
                Source: local workspace inspection of package scripts, src
                components, content data, and existing canvas context.
              </Text>
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <Grid columns={4} gap={12}>
        <Stat value="17" label="source files inspected" tone="info" />
        <Stat value="37" label="poems in archive" tone="success" />
        <Stat value="6" label="emotional rooms" tone="success" />
        <Stat value="2" label="active request forms" tone="warning" />
      </Grid>

      <Callout tone="warning" title="Review thesis">
        This PR should be reviewed less like a static brochure and more like a
        conversion flow: the archive needs to stay delightful, but the highest
        value review is proving that visitors can find, complete, and distinguish
        the custom poem and card request paths.
      </Callout>

      <H2>Changed Areas To Review</H2>
      <Table
        headers={["Area", "Files", "What to review", "Risk"]}
        rows={changedAreaRows}
        rowTone={[undefined, "warning", "warning", undefined, undefined]}
      />

      <Grid columns="1fr 1fr" gap={18}>
        <Stack gap={10}>
          <H2>Prioritized Review Focus</H2>
          <Stack gap={10}>
            {focusItems.map((item) => (
              <Card key={item.title}>
                <CardHeader trailing={<Pill tone={item.tone}>{item.priority}</Pill>}>
                  {item.title}
                </CardHeader>
                <CardBody>
                  <Text>{item.detail}</Text>
                </CardBody>
              </Card>
            ))}
          </Stack>
        </Stack>

        <Stack gap={10}>
          <H2>Verification Checklist</H2>
          <TodoList todos={verificationItems} />
          <Text tone="secondary" size="small">
            The project has an npm build script but no npm lint script in
            package.json, so linting depends on the IDE diagnostics or any
            canvas-side build diagnostics.
          </Text>
        </Stack>
      </Grid>

      <Divider />

      <H2>Risk Checklist</H2>
      <Table
        headers={["Risk", "Level", "Why it matters", "Review action"]}
        rows={riskRows}
        rowTone={["danger", "warning", "warning", undefined, undefined]}
      />

      <Grid columns="1.1fr 0.9fr" gap={18}>
        <Stack gap={8}>
          <H2>Recommended PR Summary</H2>
          <Text>
            This site establishes Euphoric Literature as a polished poetry
            experience with room-based browsing, a cinematic archive, author
            story, shop offerings, and request intake for custom poems and cards.
          </Text>
          <Text>
            The review should confirm that the emotional design still supports
            practical goals: find poems, read long-form content, move through the
            page on mobile and desktop, and submit the correct request type.
          </Text>
        </Stack>

        <Card>
          <CardHeader>Review Board Value</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <H3>Why use a canvas here?</H3>
              <Text>
                The PR has multiple review dimensions: content, motion,
                accessibility, form delivery, and conversion. Keeping them visible
                in one board makes it harder to over-focus on visuals and miss
                the request-flow risks.
              </Text>
              <div
                style={{
                  height: 1,
                  background: theme.tokens.stroke.tertiary,
                  marginTop: 4,
                }}
              />
              <Text tone="tertiary" size="small">
                Last updated from local inspection of the current Euphoric
                Literature workspace.
              </Text>
            </Stack>
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}
