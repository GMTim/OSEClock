from pathlib import Path


OUTPUT_DIR = Path("assets/tavern-clocks")

COLORS = {
    "red": {"label": "Dragonfire Liquor", "fill": "#d63a2f", "glow": "#ff9b7a"},
    "green": {"label": "Herbal Grog", "fill": "#4f8b3a", "glow": "#a6d77a"},
    "blue": {"label": "Moonwater Rum", "fill": "#3d6fb8", "glow": "#97c5ff"},
    "purple": {"label": "Witchbrew Wine", "fill": "#7750a6", "glow": "#d4b2ff"},
    "orange": {"label": "Ember Cider", "fill": "#d97a22", "glow": "#ffc37a"},
    "yellow": {"label": "Honey Mead", "fill": "#d8b22f", "glow": "#ffe989"},
    "brown": {"label": "Oak Barrel Ale", "fill": "#7a4f2a", "glow": "#c99863"},
    "black": {"label": "Night Stout", "fill": "#23201f", "glow": "#6a6460"},
    "white": {"label": "Milk Stout", "fill": "#f3efe2", "glow": "#fffdf5"},
}

SEGMENT_COUNTS = (4, 6, 8)


def svg_for(color_key: str, color_spec: dict, segments: int) -> str:
    width = 256
    height = 320
    mug_x = 48
    mug_y = 56
    mug_w = 132
    mug_h = 208
    liquid_x = 64
    liquid_y = 100
    liquid_w = 100
    liquid_h = 148
    gap = 6
    segment_h = (liquid_h - (segments - 1) * gap) / segments

    segment_markup = []
    guide_markup = []
    for index in range(segments):
      y = liquid_y + index * (segment_h + gap)
      rx = segment_h * 0.18
      segment_markup.append(
          f"""
    <g id="segment-{index + 1}" class="segment" data-segment="{index + 1}">
      <rect x="{liquid_x}" y="{y:.2f}" width="{liquid_w}" height="{segment_h:.2f}" rx="{rx:.2f}"
        fill="url(#liquidGradient-{color_key})" stroke="rgba(255,244,214,0.18)" stroke-width="1.5"/>
      <rect x="{liquid_x + 7}" y="{y + 4:.2f}" width="{liquid_w - 18}" height="{segment_h * 0.34:.2f}" rx="{rx:.2f}"
        fill="url(#shineGradient-{color_key})" opacity="0.34"/>
    </g>"""
      )
      if index < segments - 1:
          guide_y = y + segment_h + gap / 2
          guide_markup.append(
              f'<line x1="{liquid_x + 6}" y1="{guide_y:.2f}" x2="{liquid_x + liquid_w - 6}" y2="{guide_y:.2f}" '
              f'stroke="#8f6b3d" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>'
          )

    label = color_spec["label"]
    fill = color_spec["fill"]
    glow = color_spec["glow"]

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">
  <title id="title">{label} Tavern Clock - {segments} segments</title>
  <desc id="desc">A tavern mug clock asset with {segments} stacked liquid segments for {label}.</desc>
  <defs>
    <linearGradient id="woodGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#8d5a2d"/>
      <stop offset="50%" stop-color="#5f381d"/>
      <stop offset="100%" stop-color="#3e2415"/>
    </linearGradient>
    <linearGradient id="metalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f1d08b"/>
      <stop offset="100%" stop-color="#8f6830"/>
    </linearGradient>
    <linearGradient id="liquidGradient-{color_key}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="{glow}"/>
      <stop offset="100%" stop-color="{fill}"/>
    </linearGradient>
    <radialGradient id="shineGradient-{color_key}" cx="30%" cy="20%" r="85%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#110906" flood-opacity="0.25"/>
    </filter>
  </defs>

  <rect width="{width}" height="{height}" rx="24" fill="#000000" opacity="0"/>

  <g filter="url(#shadow)">
    <path d="M{mug_x + 8} {mug_y} h{mug_w - 16} a16 16 0 0 1 16 16 v{mug_h - 32} a16 16 0 0 1 -16 16 h-{mug_w - 16} a16 16 0 0 1 -16 -16 v-{mug_h - 32} a16 16 0 0 1 16 -16z"
      fill="url(#woodGradient)" stroke="#e3bf78" stroke-width="4"/>
    <path d="M184 94 q42 4 42 46 q0 42 -42 46" fill="none" stroke="#d6b06e" stroke-width="16" stroke-linecap="round"/>
    <path d="M184 94 q42 4 42 46 q0 42 -42 46" fill="none" stroke="#694222" stroke-width="8" stroke-linecap="round"/>

    <rect x="{liquid_x}" y="{liquid_y}" width="{liquid_w}" height="{liquid_h}" rx="18"
      fill="#ead7ab" fill-opacity="0.34" stroke="#a67c44" stroke-width="2"/>

    <g id="segments" data-segments="{segments}">
{''.join(segment_markup)}
    </g>

    <g id="segment-guides">
      {''.join(guide_markup)}
    </g>

    <path d="M62 88 q10 -18 26 0 q8 -16 24 -2 q11 -17 26 0 q8 -14 20 0 q11 -12 22 2 v14 h-118 z"
      fill="#f6f1df" stroke="#e8e0c4" stroke-width="3"/>

    <path d="M58 64 h112" stroke="url(#metalGradient)" stroke-width="10" stroke-linecap="round"/>
    <path d="M60 262 h108" stroke="url(#metalGradient)" stroke-width="10" stroke-linecap="round"/>
  </g>
</svg>
"""


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for color_key, color_spec in COLORS.items():
        for segments in SEGMENT_COUNTS:
            file_path = OUTPUT_DIR / f"{color_key}-{segments}.svg"
            file_path.write_text(svg_for(color_key, color_spec, segments), encoding="utf-8")


if __name__ == "__main__":
    main()
