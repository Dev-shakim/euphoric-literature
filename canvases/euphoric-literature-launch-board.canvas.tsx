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
  useHostTheme,
} from "cursor/canvas";

const serviceRows = [
  ["Custom Poems", "Live intake form", "Formspree request form"],
  ["Cards", "Live intake form", "Formspree request form"],
  ["Poetry Shirts", "Plan next", "Printful plus Shopify or Etsy"],
  ["Bookmarks / Posters", "Later drop", "Use strongest short lines"],
];

const nextMoves = [
  "Connect a real sending email and test both Formspree flows.",
  "Create pricing tiers for Custom Poems and Cards.",
  "Choose three shirt lines before opening merch.",
  "Deploy the site and add the live domain to Formspree.",
];

export default function EuphoricLiteratureLaunchBoard() {
  const theme = useHostTheme();

  return (
    <Stack gap={20}>
      <Stack gap={6}>
        <H1>Euphoric Literature Launch Board</H1>
        <Text tone="secondary">
          A focused operating view for turning the poetry site into a simple
          service and shop without making the experience feel like work.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="37" label="Poems in archive" tone="info" />
        <Stat value="6" label="Emotional rooms" tone="success" />
        <Stat value="2" label="Request forms" tone="warning" />
      </Grid>

      <Callout tone="success" title="Best next priority">
        Keep the site as the emotional brand home. Use Formspree for intake now,
        then add payment links once pricing is clear.
      </Callout>

      <H2>Service Readiness</H2>
      <Table
        headers={["Offer", "Current state", "Recommended next step"]}
        rows={serviceRows}
        rowTone={["success", "success", "warning", undefined]}
      />

      <Grid columns="1.2fr 1fr" gap={16}>
        <Stack gap={10}>
          <H2>Next Moves</H2>
          <Card>
            <CardHeader trailing={<Pill tone="info">launch path</Pill>}>
              Practical order
            </CardHeader>
            <CardBody>
              <Stack gap={10}>
                {nextMoves.map((move, index) => (
                  <Row key={move} gap={10} align="start">
                    <Pill size="sm" active>
                      {index + 1}
                    </Pill>
                    <Text>{move}</Text>
                  </Row>
                ))}
              </Stack>
            </CardBody>
          </Card>
        </Stack>

        <Stack gap={10}>
          <H2>Tool Stack</H2>
          <Stack gap={8}>
            <Row gap={8} wrap>
              <Pill active tone="success">Formspree</Pill>
              <Pill tone="info">Stripe</Pill>
              <Pill tone="info">PayPal</Pill>
              <Pill tone="neutral">Notion</Pill>
              <Pill tone="neutral">Google Sheets</Pill>
              <Pill tone="warning">Printful</Pill>
              <Pill tone="warning">Shopify</Pill>
            </Row>
            <Text tone="secondary" size="small">
              Use Formspree for story intake, Stripe or PayPal for payment,
              Notion or Sheets for order tracking, and Printful plus Shopify
              when merch is ready.
            </Text>
          </Stack>
        </Stack>
      </Grid>

      <Divider />

      <Stack gap={8}>
        <H3>Why this canvas is useful here</H3>
        <Text>
          The website has many moving parts now: poems, rooms, forms, shop
          ideas, and launch steps. This canvas keeps the business side visible
          beside the code so the next build choices stay tied to the actual
          launch plan.
        </Text>
        <Text tone="tertiary" size="small">
          Source: current Euphoric Literature workspace. Last updated for the
          current build session.
        </Text>
      </Stack>

      <div
        style={{
          height: 1,
          background: theme.tokens.stroke.tertiary,
          marginTop: 4,
        }}
      />
    </Stack>
  );
}
