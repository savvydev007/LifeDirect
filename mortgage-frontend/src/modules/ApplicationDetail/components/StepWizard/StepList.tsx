import React from "react";
import {
  List,
  ListSubheader,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
} from "@mui/material";
import { Section } from "../../data/stepData";

interface StepListProps {
  sections: Section[];
  activeStep: number;
}

const StepList: React.FC<StepListProps> = ({ sections, activeStep }) => {
  let stepCounter = 0;

  return (
    <List
      sx={{
        "& ul": { padding: 0 },
      }}
      subheader={<li />}
    >
      {sections.map((section) => (
        <li key={section.title}>
          <ul>
            {/* Section Title */}
            <ListSubheader
              sx={{
                fontWeight: "bold",
                color: "grey.600",
                lineHeight: "1.5",
                textAlign: "left",
                mt: 2,
              }}
            >
              {section.title}
            </ListSubheader>

            {/* Steps under the Section */}
            {section.steps.map((step) => {
              const currentStep = stepCounter;
              stepCounter++;

              return (
                <ListItem key={step.label} disablePadding>
                  <ListItemButton
                    selected={activeStep === currentStep}
                    sx={{
                      alignItems: "flex-center",
                      px: 1,
                      py: 0,
                    }}
                  >
                    {/* Custom SVG Icon */}
                    <Box sx={{ mr: 2, display: "flex", alignItems: "center" }}>
                      {step.icon}
                    </Box>

                    {/* Step Title and Subtitle */}
                    <ListItemText
                      primary={step.label}
                      secondary={step.subtitle}
                      slotProps={{
                        primary: {
                          fontWeight:
                            activeStep === currentStep ? "bold" : "normal",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </ul>
        </li>
      ))}
    </List>
  );
};

export default StepList;
