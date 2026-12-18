# Installation

Download the latest version from the [Releases page](https://github.com/aldirafa/ieltscalc/releases/latest).

| Platform | File to download |
| --- | --- |
| Windows 10/11 | `IELTS.Calculator_x.y.z_x64_en-US.msi` or `IELTS.Calculator_x.y.z_x64-setup.exe` |
| macOS, Apple Silicon (M1 and later) | `IELTS.Calculator_x.y.z_aarch64.dmg` |
| macOS, Intel | `IELTS.Calculator_x.y.z_x64.dmg` |
| Linux | `.AppImage` (any distro), `.deb` (Debian/Ubuntu) or `.rpm` (Fedora/openSUSE) |

The app is not code-signed, so your operating system warns you the first time you open it. This is expected for small open-source apps.

## Windows

1. Run the `.msi` or `-setup.exe` installer.
2. If **Windows protected your PC** (SmartScreen) appears, click **More info**, then **Run anyway**.

## macOS

1. Open the `.dmg` and drag **IELTS Calculator** into **Applications**.
2. The first time you open it, macOS says it cannot verify the developer. Click **Done** (or **Cancel**).
3. Open **System Settings → Privacy & Security**, scroll down, and click **Open Anyway** next to the message about IELTS Calculator. Confirm with your password.

If macOS says the app **is damaged and can't be opened**, remove the download quarantine flag in Terminal and open it again:

```bash
xattr -dr com.apple.quarantine "/Applications/IELTS Calculator.app"
```

## Linux

**AppImage**

```bash
chmod +x IELTS.Calculator_*.AppImage
./IELTS.Calculator_*.AppImage
```

**Debian / Ubuntu**

```bash
sudo apt install ./IELTS.Calculator_*_amd64.deb
```

**Fedora / openSUSE**

```bash
sudo dnf install ./IELTS.Calculator-*.x86_64.rpm
```

## Updating

Download and install the newer version over the old one. Your saved inputs are kept.
