import { Typography } from "@mui/material";

declare var VERSION: string;
declare var COMMITHASH: string;

/**
 * Footer to display the version and commit hash
 */
const VersionFooter = () => (
  <div className="fixed bottom-9 w-full">
    <Typography className="text-gray text-center text-xxs">Version: {VERSION} - Commit Hash: {COMMITHASH}</Typography>
  </div>
);

export default VersionFooter;
