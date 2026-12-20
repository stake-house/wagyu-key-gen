import { Button, Tooltip, Typography } from "@mui/material";
import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import { paths, tooltips } from "../constants";
import { GlobalContext } from "../GlobalContext";
import { KeyIcon } from "../icons/KeyIcon";
import NetworkPickerModal from "../modals/NetworkPickerModal";
import ReuseMnemonicActionModal from "../modals/ReuseMnemonicActionModal";
import { ReuseMnemonicAction } from "../types";

/**
 * Landed page of the application.
 * The user will be able to select a network and choose the primary action
 * they wish to make.
 */
const Home = () => {
  const { network } = useContext(GlobalContext);
  const [wasNetworkModalOpened, setWasNetworkModalOpened] = useState(false);
  const [showNetworkModal, setShowNetworkModal] = useState(false);
  const [showReuseMnemonicModal, setShowReuseMnemonicModal] = useState(false);
  const [createMnemonicSelected, setCreateMnemonicSelected] = useState(false);
  const [useExistingMnemonicSelected, setUseExistingMnemonicSelected] = useState(false);

  const navigate = useNavigate();

  const tabIndex = useMemo(() => showNetworkModal ? -1 : 1, [showNetworkModal]);

  const handleOpenNetworkModal = () => {
    setShowNetworkModal(true);
    setWasNetworkModalOpened(true);
  };

  const handleCloseNetworkModal = () => {
    setShowNetworkModal(false);
    if (createMnemonicSelected) {
      handleCreateNewMnemonic();
    } else if (useExistingMnemonicSelected) {
      handleUseExistingMnemonic();
    }
  };

  const handleCreateNewMnemonic = () => {
    setCreateMnemonicSelected(true);

    if (!wasNetworkModalOpened) {
      handleOpenNetworkModal();
    } else {
      navigate(paths.CREATE_MNEMONIC)
    }
  };

  const handleUseExistingMnemonic = () => {
    setUseExistingMnemonicSelected(true);

    if (!wasNetworkModalOpened) {
      handleOpenNetworkModal();
    } else {
      setShowReuseMnemonicModal(true);
    }
  };

  const handleCloseReuseActionModal = () => {
    setShowReuseMnemonicModal(false);
  };

  const handleReuseMnemonicActionSubmit = (action: ReuseMnemonicAction) => {
    setShowReuseMnemonicModal(false);
    if (action === ReuseMnemonicAction.RegenerateKeys) {

      navigate(paths.EXISTING_IMPORT);
    } else if (action === ReuseMnemonicAction.GenerateBLSToExecutionChange) {

      navigate(paths.BTEC_IMPORT);
    }
  };

  return (
    <div className="flex flex-col pt-8">
      <div className="pr-8 text-right w-full">
        <span className="text-gray text-sm">Select Network:</span>{" "}
        <Button
          color="primary"
          onClick={handleOpenNetworkModal}
          tabIndex={tabIndex}
        >
          {network}
        </Button>
      </div>

      <div className="flex flex-col items-center mt-4">
        <Typography className="text-4xl mb-5" variant="h1">Welcome!</Typography>

        <KeyIcon />

        <Typography className="mt-2">Your key generator for staking on Ethereum.</Typography>
        <Typography>
          You should run this tool{" "}
          <Tooltip title={tooltips.OFFLINE}>
            <span className="underline">offline</span>
          </Tooltip>{" "}
          for your own security.
        </Typography>

        <div className="mt-5">
          <div>
            <span className="text-gray">Github:</span>{" "}
            <span className="text-sm">https://github.com/stake-house/wagyu-key-gen</span>
          </div>
          <div>
            <span className="text-gray">Support:</span>{" "}
            <span className="text-sm">https://dsc.gg/ethstaker</span>
          </div>
        </div>

        <Button
          variant="contained"
          color="primary"
          className="mt-5"
          onClick={handleCreateNewMnemonic}
          tabIndex={tabIndex}
        >
          Create New Secret Recovery Phrase
        </Button>

        <Tooltip title={tooltips.IMPORT_MNEMONIC}>
          <Button
            className="text-gray mt-2"
            size="small"
            onClick={handleUseExistingMnemonic}
            tabIndex={tabIndex}
          >
            Use Existing Secret Recovery Phrase
          </Button>
        </Tooltip>
      </div>

      <NetworkPickerModal
        onClose={handleCloseNetworkModal}
        showModal={showNetworkModal}
      />

      <ReuseMnemonicActionModal
        onClose={handleCloseReuseActionModal}
        onSubmit={handleReuseMnemonicActionSubmit}
        showModal={showReuseMnemonicModal}
      />
    </div>
  )
};

export default Home;
