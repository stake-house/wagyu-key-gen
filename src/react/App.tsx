import { CssBaseline, ThemeProvider, StyledEngineProvider } from "@mui/material";
import { FC, ReactElement } from "react";
import { Outlet, RouterProvider, createHashRouter } from "react-router";

import BTECContextWrapper from "./BTECContext";
import { OnlineDetector } from "./components/OnlineDetector";
import VersionFooter from "./components/VersionFooter";
import { paths } from "./constants";
import GlobalContextWrapper from "./GlobalContext";
import KeyCreationContextWrapper from "./KeyCreationContext";
import ConfigureValidatorKeys from "./pages/ConfigureValidatorKeys";
import ConfigureWithdrawalAddress from "./pages/ConfigureWithdrawalAddress";
import CreateCredentialsChange from "./pages/CreateCredentialsChange";
import CreateMnemonic from "./pages/CreateMnemonic";
import CreateValidatorKeys from "./pages/CreateValidatorKeys";
import FinishCredentialsGeneration from "./pages/FinishCredentialsGeneration";
import FinishKeyGeneration from "./pages/FinishKeyGeneration";
import Home from "./pages/Home";
import MnemonicImport from "./pages/MnemonicImport";
import theme from "./theme";

/**
 * Shared layout for every page: global context, online detection and the version footer.
 */
const Layout: FC = (): ReactElement => (
  <GlobalContextWrapper>
    <main className="tw-flex tw-flex-col tw-h-[100vh]">
      <OnlineDetector />
      <Outlet />
      <VersionFooter />
    </main>
  </GlobalContextWrapper>
);

/**
 * Routing for the application. Broken into four sections:
 * - Primary home page
 * - Routes for creating a mnemonic and validator keys
 * - Routes for using an existing mnemonic to create validator keys
 * - Routes for generating the credentials change
 *
 * Each of the three flows is wrapped in a React Context that will store
 * the inputs of the user to be accessible across each page. This prevents
 * prop drilling
 */
const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },

      // Create Mnemonic & Keys Flow
      {
        element: <KeyCreationContextWrapper><Outlet /></KeyCreationContextWrapper>,
        children: [
          { path: paths.CREATE_MNEMONIC, element: <CreateMnemonic /> },
          { path: paths.CONFIGURE_CREATE, element: <ConfigureValidatorKeys /> },
          { path: paths.CREATE_KEYS_CREATE, element: <CreateValidatorKeys /> },
          { path: paths.FINISH_CREATE, element: <FinishKeyGeneration /> },
        ],
      },

      // Import Mnemonic & Generate Keys Flow
      {
        element: <KeyCreationContextWrapper><Outlet /></KeyCreationContextWrapper>,
        children: [
          { path: paths.EXISTING_IMPORT, element: <MnemonicImport /> },
          { path: paths.CONFIGURE_EXISTING, element: <ConfigureValidatorKeys /> },
          { path: paths.CREATE_KEYS_EXISTING, element: <CreateValidatorKeys /> },
          { path: paths.FINISH_EXISTING, element: <FinishKeyGeneration /> },
        ],
      },

      // Update Withdrawal Credentials Flow
      {
        element: <BTECContextWrapper><Outlet /></BTECContextWrapper>,
        children: [
          { path: paths.BTEC_IMPORT, element: <MnemonicImport /> },
          { path: paths.CONFIGURE_BTEC, element: <ConfigureWithdrawalAddress /> },
          { path: paths.CREATE_CREDENTIALS, element: <CreateCredentialsChange /> },
          { path: paths.FINISH_CREDENTIALS, element: <FinishCredentialsGeneration /> },
        ],
      },
    ],
  },
]);

const App: FC = (): ReactElement => {
  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </StyledEngineProvider>
  );
};

export default App;
