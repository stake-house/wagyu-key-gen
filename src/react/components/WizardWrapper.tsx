import { ReactNode, useContext } from "react";
import { Step, StepLabel, Stepper, Typography } from "@mui/material";

import { stepLabels } from "../constants";
import { GlobalContext } from "../GlobalContext";
import { StepKey } from "../types";

interface WizardWrapperParams {
  actionBarItems: ReactNode[];
  activeTimelineIndex: number;
  children: ReactNode;
  timelineItems: StepKey[];
  title: string;
}

/**
 * Wrapper of a page to display the network, title, stepper, and action bar buttons.
 *
 * @param actionBarItems A list of buttons to display
 * @param activeTimelineIndex The index of the timelineItems array that is active
 * @param children The inner content of the page
 * @param timelineItems A list of steps to display
 * @param title The title to appear at the top of the page
 */
const WizardWrapper = ({
  actionBarItems,
  activeTimelineIndex,
  children,
  timelineItems,
  title,
}: WizardWrapperParams) => {
  const { network } = useContext(GlobalContext);

  return (
    <div className="flex flex-col w-full h-full">
      <div className="mt-2 mb-8 text-right">
        <Typography variant="caption" className="text-gray mr-6">
          Network: {network}
        </Typography>
      </div>

      <div className="px-28 mb-8">
        <Typography className="text-center" variant="h1">
          {title}
        </Typography>
      </div>

      {children}

      <div className="grow" />

      <Stepper
        activeStep={activeTimelineIndex}
        alternativeLabel
        className="bg-transparent mb-14"
      >
        {timelineItems.map((step: StepKey, index: number) => (
          <Step key={index}>
            <StepLabel>{stepLabels[step]}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <div className="flex flex-row justify-around mb-20 h-[37px]">
        {actionBarItems.map((item: ReactNode, index: number) => (
          <div className="text-center min-w-[150px]" key={index}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WizardWrapper;
