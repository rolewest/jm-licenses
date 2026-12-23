# Replacing FFmpeg with a complete provider runtime

FFmpeg in these runtime archives is LGPL-2.1-or-later. JM spawns `ffmpeg` and `ffprobe` as
separate processes and does not link `libav*` into its own executable, so they can be modified and
replaced with compatible builds. The archives contain the exact upstream source under `source/`
and the build recipe is in this source kit.

## Supported mechanism: a complete replacement tree

The official managed runtime directory is integrity-protected: every installed file is compared
with its size and SHA-256 marker. **Do not edit files inside that folder.** A modified official
folder is reported as `corrupt` and is not run.

1. Close Video Studio and keep a copy of the original runtime folder.
2. Extract this kit and build a **complete compatible runtime tree** with
   `build-ffmpeg-runtime.sh` (or your own build using the exact 8.1.4 sources and matching ABI
   majors: `libavcodec.so.62`, `libavformat.so.62`, `libavutil.so.60`, `libavfilter.so.11`,
   `libavdevice.so.62`, `libswscale.so.9`, `libswresample.so.6`; Windows DLL names
   `avcodec-62.dll`, `avformat-62.dll`, `avutil-60.dll`, `avfilter-11.dll`, `avdevice-62.dll`,
   `swscale-9.dll`, `swresample-6.dll`). The output tree must contain `ffmpeg`/`ffprobe` (`.exe` on
   Windows) and all libraries they need.
3. Check the result:

   ```sh
   ./ffmpeg -hide_banner -version
   ./ffmpeg -hide_banner -L
   ./ffprobe -hide_banner -version
   ```

4. Select the complete tree through one of JM's existing complete-provider routes:
   - **Override pair:** set `JM_VIDEO_FFMPEG` to the tree's `ffmpeg` and `JM_VIDEO_FFPROBE` to
     its `ffprobe`. Both files must be in the same directory; the resolver probes that directory.
   - **System pair:** put the tree's directory on `PATH` ahead of other FFmpeg installations so
     `ffmpeg` and `ffprobe` are found together.
5. Video Studio probes the selected pair for capabilities, matching versions, LGPL licence and a
   short VP9 + Opus smoke encode before using it. Unmodified installs keep strict SHA-256
   verification; the app never silently overwrites a modified runtime, and an explicit reinstall
   restores the verified official copy.

A dedicated in-app "replacement runtime" folder is not implemented. The complete-provider routes
above are the supported replacement mechanism today.

## Platform notes for a complete tree

### Linux x64 / ARM64

Archive layout: `ffmpeg` and `ffprobe` in the root, shared libraries and version symlinks in `lib/`.
The executables record `RUNPATH=$ORIGIN/lib`; each real shared library records `$ORIGIN`. Keep the
`lib/` symlinks pointing at the real versioned files. If your rebuilt binaries differ, set the
runpaths on the replacement tree:

```sh
patchelf --set-rpath '$ORIGIN/lib' <tree>/ffmpeg <tree>/ffprobe
patchelf --set-rpath '$ORIGIN' <tree>/lib/libavcodec.so.62.28.104
```

The runtime needs no `LD_LIBRARY_PATH`; point `JM_VIDEO_FFMPEG`/`JM_VIDEO_FFPROBE` at the tree or
put its directory first on `PATH` for the process that launches JM.

### macOS x64 / ARM64

Archive layout: `ffmpeg`, `ffprobe`, `lib/*.dylib` (regular versioned files, no symlinks). Every
install name and reference is `@executable_path/lib/<real file>`. Ensure your rebuilt tree uses the
same layout; if a rebuilt dylib's install name or dependency differs, rewrite it with
`install_name_tool -id` / `-change` and re-sign it with `codesign --force --sign -`. Locally built
files may need `xattr -d com.apple.quarantine` before Gatekeeper allows them. Then select the tree
through the override pair or system `PATH`.

### Windows x64 / ARM64

Archive layout: `ffmpeg.exe`, `ffprobe.exe` and all DLLs in one directory. Windows x64 also carries
`libwinpthread-1.dll` (LLVM-MinGW); ARM64 does not. DLL names are `avcodec-62.dll`,
`avdevice-62.dll`, `avfilter-11.dll`, `avformat-62.dll`, `avutil-60.dll`, `swresample-6.dll`,
`swscale-9.dll` (and `libwinpthread-1.dll` on x64). Keep all of them in the replacement tree
directory; Windows loads the DLLs beside the executables. Set `JM_VIDEO_FFMPEG` and
`JM_VIDEO_FFPROBE` to the tree's executables, or put that directory first on `PATH`. An unsigned
locally built DLL may trigger Windows SmartScreen or reputation prompts.

## Security and support expectations

- Only run libraries you built or trust; a replacement is executable code with the same access as
  the runtime process.
- Keep your modified source and build script with the replacement so you can reproduce it.
- A replacement is the user's own build, not a publisher-verified runtime. JM does not download or
  redistribute it and does not claim its hash matches the official marker.
