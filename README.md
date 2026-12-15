# RoboMetriX project page

<p>
  <a href="https://robometrix.github.io/"><img src="public/icons/project.svg" width="17" height="17" alt="" align="center"> Project page</a> &nbsp;·&nbsp;
  <a href="https://arxiv.org/abs/2612.08560v1"><img src="public/icons/arxiv.svg" width="17" height="17" alt="" align="center"> Paper</a> &nbsp;·&nbsp;
  <a href="https://github.com/RoboMetriX/RoboMetriX-Bench"><img src="public/icons/github.svg" width="17" height="17" alt="" align="center"> Benchmark code</a> &nbsp;·&nbsp;
  <a href="https://huggingface.co/datasets/RoboMetriX01/RoboMetriX-Assets"><img src="public/icons/huggingface.svg" width="20" height="20" alt="" align="center"> Simulation assets</a> &nbsp;·&nbsp;
  <a href="https://huggingface.co/datasets/RoboMetriX01/RoboMetriX-Data"><img src="public/icons/huggingface.svg" width="20" height="20" alt="" align="center"> Trajectory data</a>
</p>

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
