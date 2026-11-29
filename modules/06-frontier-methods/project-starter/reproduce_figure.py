"""Recreate the teaching figure from Morio et al. (NeurIPS 2025), Table 3.

Run: python reproduce_figure.py
Requires Matplotlib. The PDF and SVG are written to the current directory.
Source: https://doi.org/10.52202/085713-2956
"""
from pathlib import Path

import matplotlib.pyplot as plt
from matplotlib.lines import Line2D


# Each score is micro-F1 on that platform's test set, expressed as a percentage.
# The paper holds the backbone, number of examples, transcript and entity rule fixed.
# The first score uses an example without embedding search. The second uses search.
observations = [("YouTube", 64.0, 66.2), ("Facebook", 59.1, 70.5)]


def main():
    teal, ink, muted = "#087F82", "#183641", "#506874"
    plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 13,
                         "pdf.fonttype": 42, "svg.fonttype": "none"})
    fig, ax = plt.subplots(figsize=(10.0, 3.8))
    for y, (platform, without, with_search) in zip([1, 0], observations):
        ax.plot([without, with_search], [y, y], color="#9CB2B8", linewidth=3, zorder=1)
        ax.scatter(without, y, s=95, facecolor="white", edgecolor=muted, linewidth=2, zorder=3)
        ax.scatter(with_search, y, s=110, marker="D", color=teal, zorder=3)
        for value, offset in [(without, -16), (with_search, 14)]:
            ax.annotate(f"{value:.1f}", (value, y), xytext=(0, offset),
                        textcoords="offset points", ha="center", va="center", color=ink)
        gain = with_search - without
        ax.text(75.8, y, f"+{gain:.1f} points", ha="right", va="center", color=teal, weight="bold")
        print(f"{platform}: {with_search:.1f} - {without:.1f} = {gain:.1f} percentage points")

    ax.set(xlim=(54, 76), ylim=(-0.6, 1.6), yticks=[1, 0], yticklabels=["YouTube", "Facebook"],
           xticks=[55, 60, 65, 70, 75], xlabel="Micro-F1 (%) on each platform's test set")
    ax.tick_params(axis="both", length=0, pad=8, colors=ink)
    ax.set_axisbelow(True)
    ax.grid(axis="x", color="#E0E8E9")
    for spine in ax.spines.values():
        spine.set_visible(False)
    legend = [Line2D([], [], linestyle="none", marker="o", markerfacecolor="white",
                     markeredgecolor=muted, markeredgewidth=2, label="Search off"),
              Line2D([], [], linestyle="none", marker="D", color=teal, label="Search on")]
    ax.legend(handles=legend, loc="lower left", bbox_to_anchor=(0.0, 1.01),
              ncol=2, frameon=False, borderaxespad=0)
    fig.subplots_adjust(left=.15, right=.98, bottom=.23, top=.79)
    for suffix in ("pdf", "svg"):
        fig.savefig(Path.cwd() / f"retrieval_comparison.{suffix}", facecolor="white")
    plt.close(fig)


if __name__ == "__main__":
    main()
