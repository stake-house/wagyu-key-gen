import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Button, Typography } from "@mui/material";

import FolderSelector from "../components/FolderSelector";
import Loader from "../components/Loader";
import WizardWrapper from "../components/WizardWrapper";
import {
  CreateMnemonicFlow,
  ETH_TO_GWEI,
  ExistingMnemonicFlow,
  paths,
} from "../constants";
import { GlobalContext } from "../GlobalContext";
import { KeyCreationContext } from "../KeyCreationContext";
import { NetworkConfig } from "../types";

/**
 * Allows the user to select a destination folder for the validator keys.
 * After which the user can attempt to generate the keys.
 */
const CreateValidatorKeys = () => {
  const {
    setFolderLocation,
    amount,
    index,
    numberOfKeys,
    mnemonic,
    password,
    withdrawalAddress,
    compounding,
  } = useContext(KeyCreationContext);
  const { network } = useContext(GlobalContext);
  const navigate = useNavigate();
  const location = useLocation();
  const usingExistingFlow = location.pathname === paths.CREATE_KEYS_EXISTING;

  const [creatingKeys, setCreatingKeys] = useState(false);
  const [generationError, setGenerationError] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("");

  useEffect(() => {
    if (!mnemonic) {
      navigate(usingExistingFlow ? paths.EXISTING_IMPORT : paths.CREATE_MNEMONIC, { replace: true });
    }
  }, []);

  const onFolderSelect = (folder: string) => {
    setSelectedFolder(folder);
  };

  /**
   * Will attempt to generate the validator keys with the provided folder and if successful
   * will send the user to the final step of the flow
   */
  const createKeys = () => {
    setCreatingKeys(true);

    let appendedWithdrawalAddress = withdrawalAddress;

    if (withdrawalAddress !== "" && !withdrawalAddress.toLowerCase().startsWith("0x")) {
      appendedWithdrawalAddress = "0x" + withdrawalAddress;
    }

    // Convert user provided amount to integer representation of gwei
    const gweiAmount = parseInt((amount * NetworkConfig[network].multiplier * ETH_TO_GWEI).toString());

    window.eth2Deposit.generateKeys(
      mnemonic,
      index,
      gweiAmount,
      numberOfKeys,
      network,
      password,
      appendedWithdrawalAddress,
      compounding,
      selectedFolder,
    ).then(() => {
      setFolderLocation(selectedFolder);
      navigate(usingExistingFlow ? paths.FINISH_EXISTING : paths.FINISH_CREATE, { replace: true });
    }).catch((error) => {
      const errorMsg = ('stderr' in error) ? error.stderr : error.message;
      setGenerationError(errorMsg);
      setCreatingKeys(false);
    })
  };

  const onBackClick = () => {
    setFolderLocation("");
    navigate(-1);
  };

  const onNextClick = () => {
    if (selectedFolder) {
      createKeys();
    }
  };

  return (
    <WizardWrapper
      actionBarItems={creatingKeys ? [] : [
        <Button variant="contained" color="primary" onClick={() => onBackClick()} tabIndex={3}>Back</Button>,
        <Button variant="contained" color="primary" disabled={!selectedFolder} onClick={() => onNextClick()} tabIndex={2}>Create</Button>,
      ]}
      activeTimelineIndex={2}
      timelineItems={usingExistingFlow ? ExistingMnemonicFlow : CreateMnemonicFlow}
      title="Create Keys"
    >
      { creatingKeys ? (
        <Loader message="The duration of this process depends on how many keys you are generating and the performance of your computer.  Generating one key takes about 30 seconds.  Generating 100 keys may take about 10 minutes." />
      ) : (
        <div className="tw-flex tw-flex-col tw-items-center tw-gap-4">
          <Typography>Choose a folder where we should save your keys.</Typography>

          <FolderSelector onFolderSelect={onFolderSelect} />

          {selectedFolder && <Typography>You've selected: {selectedFolder}</Typography>}

          {generationError && <Typography color="error">{generationError}</Typography>}
        </div>
      )}
    </WizardWrapper>
  )
};

export default CreateValidatorKeys;

