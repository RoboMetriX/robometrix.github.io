# RoboMetriX project page

[Project page](https://robometrix.github.io/) · [Paper](https://arxiv.org/abs/2612.08560v1) · [Benchmark code](https://github.com/RoboMetriX/RoboMetriX-Bench) · [Simulation assets](https://huggingface.co/datasets/RoboMetriX01/RoboMetriX-Assets) · [Trajectory data](https://huggingface.co/datasets/RoboMetriX01/RoboMetriX-Data)

This repository powers the [leaderboard](https://robometrix.github.io/#/leaderboard) and [trajectory explorer](https://robometrix.github.io/#/explorer). To run the simulator, follow the [benchmark setup](https://github.com/RoboMetriX/RoboMetriX-Bench#getting-started).

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

The site includes summaries for 3,600 episodes and 16 local examples. For all timelines and frames, copy `.env.example` to `.env.local` before starting Vite. Leave `VITE_MEDIA_BASE_URL` empty for local examples only. GitHub Pages reads the same setting from the repository variable.

```bash
pnpm build
pnpm preview
```

## Archive format

The [Hugging Face archive](https://huggingface.co/datasets/RoboMetriX01/RoboMetriX-Data) contains 3,600 timelines and 3,599 videos. The DeepSeek Flash QA run for `rectangle_formation` at seed 107 has frames and no MP4. Consult `has_video` in the index before starting playback.

The site loads `public/data/index.json` locally. Its `bundled` flag identifies the 16 local examples, so keep it separate from the archive index. Each remote episode uses `episodes/<model_id>/<protocol>/<task_id>/seed-<seed>/`. The player resolves JPEG keys from `timeline.json` through `frames_index.json` and reads byte ranges from `frames.bin`. A custom host must support cross-origin requests and byte ranges.

The export script creates a staging directory from local experiments. Verify the frame layout and pack remote frames before publishing a new archive.

```bash
python3 scripts/export_web_bundle.py \
  --source-root /path/to/raw-experiments \
  --output-dir /path/to/web-bundle \
  --task-covers-dir /path/to/web-bundle/task-covers \
  --bundle-mode all
```
