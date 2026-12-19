import { Button, Typography } from "@mui/material";
import PermScanWifiIcon from "@mui/icons-material/PermScanWifi";
import React from "react";

import OnlineWarningModal from "../modals/OnlineWarningModal";

/**
 * This will add an event listener to detect the users internet connectivity.
 * If active, a pulsing warning icon with text will appear on the screen that
 * when clicked will show a modal to warn the user of the danger of internet
 * connectivity.
 */
export const OnlineDetector = () => {
  const [open, setOpen] = React.useState<boolean>(false);
  const [showWarning, setShowWarning] = React.useState<boolean>(false);

  const updateOnlineStatus = () => {
    if (navigator.onLine) {
      setShowWarning(true);
      window.removeEventListener("online", updateOnlineStatus);
    }
  };

  React.useEffect(() => {
    window.addEventListener("online", updateOnlineStatus);
    updateOnlineStatus();

    return () => {
      window.removeEventListener("online", updateOnlineStatus);
    };
  }, []);

  const onHideWarning = () => {
    setOpen(false);
    setShowWarning(false);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      {showWarning && (
        <Button className="w-[210px] h-[50px] fixed top-6 left-2 cursor-pointer text-orange" onClick={() => setOpen(true)}>
          <div className="absolute w-0 h-0 left-6 bg-[rgba(250, 30, 14, 0)] animate-OnlinePulse rounded-full" />
          <PermScanWifiIcon className="mr-1 z-10"/>
          <Typography variant="body1">Internet Detected</Typography>
        </Button>
      )}

      <OnlineWarningModal
        onClose={onClose}
        onHideWarning={onHideWarning}
        open={open}
      />
    </>
  )
};
