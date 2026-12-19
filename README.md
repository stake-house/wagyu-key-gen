# Wagyu Key Gen

Wagyu Key Gen is a GUI application providing functionality to the [ethstaker-deposit-cli](https://github.com/ethstaker/ethstaker-deposit-cli). It is a React app running in Electron.  See `src/electron/` for the simple electron app and `src/react/` for where the magic happens.

### Download wagyu at [https://wagyu.gg](https://wagyu.gg)

### Wagyu Audit by HashCloak [Wagyu Key Gen Audit Report](https://github.com/stake-house/wagyu-key-gen/files/7693548/Wagyu.Key.Gen.Audit.Report.pdf)

## Environment Configuration & Dependencies
Prior to running Wagyu Key Gen a few dependencies need to be installed.

| Tool | Version | Notes |
|------|---------|-------|
| Node.js | 22.12 or later (current LTS recommended) | Required by Electron. |
| Yarn | Any | Install globally with `npm install -g yarn`. The repository pins the Yarn version it uses (`.yarn/releases`), so the global install only needs to find it. |
| Python | **3.12** | Used to bundle the deposit CLI. Newer versions (3.13+) can fail to build some of the CLI's dependencies. CI builds with 3.12. |
| PyInstaller | Latest | Installed inside a Python virtual environment (see below). |

The Python steps below use a virtual environment (`.venv`, ignored by git) so the CLI is always bundled with Python 3.12, whatever your system's default Python is. Activate it (`source .venv/bin/activate`, or `.venv\Scripts\activate` on Windows) in any new terminal before running `yarn buildcli` / `yarn buildcliwin`.

### Ubuntu 22.04 and later
Execute all those commands in your terminal to setup your dev environment.

Releases are built on Ubuntu 22.04: its older GLIBC makes the Linux build compatible with more distributions. More details [here](https://pyinstaller.org/en/stable/usage.html#making-gnu-linux-apps-forward-compatible).

```console
sudo apt update
sudo apt install -y curl software-properties-common
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -

# Ubuntu 22.04 only: Python 3.12 comes from the deadsnakes PPA (24.04 ships it already)
sudo add-apt-repository -y ppa:deadsnakes/ppa

sudo apt install -y build-essential nodejs git zlib1g-dev python3.12 python3.12-venv python3.12-dev

sudo npm install -g yarn

git clone https://github.com/stake-house/wagyu-key-gen
cd wagyu-key-gen

python3.12 -m venv .venv
source .venv/bin/activate
pip install pyinstaller

yarn install
yarn buildcli
```

### Windows 10 and later
- Open a command prompt window (Press `⊞ Win`+`R`, type `cmd` and press `↵ Enter`) and install Node.js LTS, Python 3.12 and Git:
```console
winget install OpenJS.NodeJS.LTS Python.Python.3.12 Git.Git
```
- Close and reopen the command prompt so the new tools are on your `PATH`, then install yarn, clone the repository and install the required packages:
```console
npm install -g yarn

git clone https://github.com/stake-house/wagyu-key-gen
cd wagyu-key-gen

py -3.12 -m venv .venv
.venv\Scripts\activate
pip install pyinstaller

yarn install
yarn buildcliwin
```

### macOS 11 and later
Execute all those commands in your terminal to setup your dev environment.  You may be prompted to install "command line developer tools" at some point and please do it.

```console
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> /Users/$USER/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"

brew install git node python@3.12
npm install -g yarn

git clone https://github.com/stake-house/wagyu-key-gen
cd wagyu-key-gen

python3.12 -m venv .venv
source .venv/bin/activate
pip install pyinstaller

yarn install
yarn buildcli
```

## Start Wagyu Key Gen
Run the following commands in the repository directory:

 - `yarn build`
   - `yarn build:watch` (will reload build on changes)
   - _In order to get them to show in the app press `ctrl+r` or `cmd+r` once the app is started._
 - `yarn start`

The first `yarn start` downloads the Electron binary, so it takes a little longer.

`yarn buildcli` (or `yarn buildcliwin`) only needs to be run again when the deposit CLI or its Python dependencies change. Without it, the app opens but cannot generate a Secret Recovery Phrase or keys.

## To run diagnostics
To open dev tools when in Wagyu Key Gen use `Ctrl` + `Shift` + `I`

## Bundling
We use [electron-builder](https://www.electron.build/) to create executable bundles for Wagyu Key Gen.  Run the following to create a bundle:
 - `yarn run build`
 - `yarn run buildcli` (or `yarn run buildcliwin` on Windows)
 - `yarn run dist`

Your assets will be in the `dist/` folder.

To create an unpacked app instead of an installer (quicker, useful for testing), use `yarn run pack`. Note that plain `yarn pack` runs Yarn's built-in command, which creates a `package.tgz` instead.

## Design
Current designs: https://www.figma.com/file/jcF78fVjndvM2hOPvifl0N/Wagyu-Key?node-id=1%3A4

## Funding

If you would like to help us with funding this project, you can send your funds directly to `wagyutools.eth`.

## Support
Reach out to the EthStaker community:
 - on [discord](https://dsc.gg/ethstaker)
 - on [reddit](https://www.reddit.com/r/ethstaker/)

## License
[GPL](LICENSE)
