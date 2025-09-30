import React, { useMemo, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  CssBaseline,
  Box,
  Card,
  CardContent,
  CardActionArea,
  Chip,
  Stack,
  Divider,
  IconButton,
  Switch,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";

// -----------------------------
// RAAMS CTO Demo – Cards Dashboard (CSS Grid version)
// -----------------------------

const CONFIG: Record<string, string[]> = {
  Report: [
    "IDI AUM",
    "MFT Partners",
    "Usage Statement",
    "PRD",
    "RTS",
    "PRD Reporting",
    "Hosting",
    "IGN Service Provider Reporting",
    "End User",
    "S2F Reporting",
    "ICE PDP",
    "MD Vendor Reporting",
    "ICE",
    "NYSE",
  ],
  Order: [
    "IGN PO",
    "ESG Viewer Request",
    "Prop Data Order",
    "ICE Order",
    "NYSE Order",
    "Fee Waiver",
    "Data Feed Request",
    "Subscriber Approval",
  ],
  Attest: [
    "PRD Attestation Portal",
    "IGN Compliance Notices",
    "Non Display",
    "Consolidated Volume",
    "Non Pro",
  ],
  Financial: [
    "Payment History",
    "Credit Card Payments",
    "60+ Revenue Streams on the Invoice Viewer",
  ],
  Inventory: ["Data Viewer", "Unauthorizations", "Products", "Inactives"],
  Account: [
    "Billing Profiles",
    "Access Management",
    "Contact Management",
    "Contracts",
    "Agreements",
  ],
  Entitlement: ["NYSE Axway / AWS Cloud", "ICE MD Sterling", "Raw Tick"],
};

const paletteBySection: Record<string, string> = {
  Report: "#AEE4FF",
  Order: "#C8CDD0",
  Attest: "#E6E6E6",
  Financial: "#EFEFEF",
  Inventory: "#DADADA",
  Account: "#3A3A3A",
  Entitlement: "#7AD3F7",
};

type SectionProps = {
  name: string;
  items: string[];
  dense: boolean;
};

function Section({ name, items, dense }: SectionProps) {
  return (
    <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
      <Box sx={{ background: paletteBySection[name] ?? "#e9ecef", px: 2, py: 1 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography
            variant="subtitle1"
            fontWeight={700}
            data-testid={`section-${name}`}
            color={name === "Account" ? "white" : "inherit"}
          >
            {name}
          </Typography>
          <Chip size="small" label={`${items.length}`} title="# of features" />
        </Stack>
      </Box>

      <CardContent sx={{ p: 1.5 }}>
        {/* Inner grid of feature cards */}
        <Box
          sx={{
            display: "grid",
            gap: 1.2,
            gridTemplateColumns: {
              xs: "1fr",
              sm: dense ? "1fr 1fr" : "1fr",
            },
          }}
        >
          {items.map((label, idx) => (
            <Card key={idx} variant="outlined" sx={{ borderRadius: 2 }}>
              <CardActionArea data-testid={`card-${name}-${label.replace(/\s+/g, "-")}`}>
                <Box sx={{ p: 1.25, display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography variant="body2" sx={{ flex: 1 }}>
                    {label}
                  </Typography>
                  <IconButton size="small" aria-label="info" tabIndex={-1}>
                    <InfoIcon fontSize="inherit" />
                  </IconButton>
                </Box>
              </CardActionArea>
            </Card>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}

export default function App(): JSX.Element {
  const [dense, setDense] = useState(false);
  const sections = useMemo(() => Object.entries(CONFIG), []);

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" color="default" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ flex: 1 }} data-testid="title-RAAMS">
            RAAMS – Capability Overview (CTO Demo)
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2">Dense</Typography>
            <Switch
              checked={dense}
              onChange={(e) => setDense(e.target.checked)}
              inputProps={{ "data-testid": "toggle-dense" }}
            />
          </Stack>
        </Toolbar>
        <Divider />
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        {/* Outer responsive grid of sections */}
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
          }}
        >
          {sections.map(([name, items]) => (
            <Section key={name} name={name} items={items} dense={dense} />
          ))}
        </Box>

        <Box sx={{ mt: 3 }}>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="overline" gutterBottom>
            Scripted demo flows
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            {[
              "Onboard-New-Customer",
              "Order-Data-Feed",
              "Attest-Compliance",
              "Review-Invoice",
              "Manage-Inventory",
              "Adjust-Account-Profile",
              "Provision-Entitlements",
            ].map((flow) => (
              <Chip
                key={flow}
                label={flow.replaceAll("-", " ")}
                clickable
                data-testid={`flow-${flow}`}
              />
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
