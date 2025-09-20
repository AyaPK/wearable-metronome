# Metronome (Tizen Galaxy Wearable)

A Galaxy Wearable app built with Tizen Studio. This project provides a metronome experience on Tizen-based smartwatches.

## Prerequisites

- Tizen Studio (latest) with:
  - Tizen SDK (Wearable)
  - Emulator Manager
  - Baseline SDK + Platforms/Tools for your target device version
- Java 8+ (for Tizen tooling where applicable)
- For .NET projects: .NET SDK compatible with your Tizen profile (if applicable)
- A Samsung/Tizen certificate profile (for device deployment)

## Getting Started

1. Open Tizen Studio.
2. File > Import > Tizen > Tizen Project, then select this project folder `Metronome/`.
3. Ensure the correct profile is selected (Wearable) and the target platform version matches your device/emulator.

## Project Structure

Common folders you may see in a Tizen wearable project:

- `src/` or `src/` + language-specific folders for code
- `res/` for images, layouts, and strings
- `inc/` for C/C++ headers (native projects)
- `shared/` or `libs/` for dependencies
- `config.xml` (web) or `tizen-manifest.xml` (native/.NET) for app metadata
- `bin/`, `obj/`, `Debug/`, `Release/` are build outputs (ignored by Git)

Note: This repository includes a `.gitignore` tuned for Tizen Studio to avoid committing build artifacts, local IDE settings, and signing materials.

## Build and Run (Tizen Studio GUI)

- Select your project in the `Project Explorer`.
- Right-click > `Build` (or use the hammer icon) to compile/package.
- Start an emulator from `Emulator Manager` or connect a device (Developer Mode + Device Manager pairing).
- Right-click project > `Run As` > `Tizen Wearable Web App` / `Tizen Wearable Native App` / `.NET` depending on project type.

## Build and Run (tizen CLI)

If you prefer CLI operations, ensure the Tizen CLI is on your PATH. From the project root `Metronome/`:

```bash
# Build
tizen build-web            # for Web project
# or
tizen build-native         # for Native project
# or
tizen build-dotnet         # for .NET project

# Package (outputs .wgt/.tpk/.rpm depending on type)
tizen package -t wgt       # web
# or
tizen package -t tpk       # native
# or
tizen package -t rpm       # .NET

# List connected targets
tizen target list

# Install to target (replace TARGET with actual target name)
tizen install -n <PACKAGE_FILE> -t <TARGET>

# Launch installed app
tizen run -p <PACKAGE_ID> -t <TARGET>
```

Notes:
- For `tizen run -p`, the `<PACKAGE_ID>` can be found in `config.xml`/manifest or from `tizen package --list` output after install.
- You may need to select a `--profile` or set `tizen cli-config` for your profile, depending on setup.

## Certificates & Signing

To run on a physical device, you need a valid certificate profile:

- Open `Certificate Manager` in Tizen Studio and create a Samsung or Tizen certificate profile.
- Associate the profile with your project via `Project > Properties > Tizen > Certificate`.
- Keep private keys and `profiles.xml` out of version control. This repo's `.gitignore` excludes common signing artifacts by default.

## Debugging

- Use `Run > Debug As > Tizen Wearable ...` to attach the debugger.
- For Web apps, open the Web Inspector via Tizen Studio for live debugging.
- For Native/.NET, set breakpoints and use the standard debugger tooling in Tizen Studio.

## Versioning & Packaging

- Update version information in `config.xml` (web) or the manifest (`tizen-manifest.xml`/`tizen-manifest.xml + AssemblyInfo.cs` for .NET) before releasing.
- Rebuild and package to generate distributables (`.wgt`, `.tpk`, or `.rpm`).

## Troubleshooting

- Emulator not showing? Ensure Intel HAXM or Hyper-V configuration is compatible with your environment.
- Device not detected? Use `Device Manager` to connect via Wi‑Fi or USB, and enable `Developer options` on the watch.
- Certificate errors? Re-create or re-import the profile in `Certificate Manager`, and re-select it in project properties.

## Contributing

- Branch from `main` and open a PR.
- Keep features focused and include a brief description in the PR.

## License

Include your preferred license here (e.g., MIT).
