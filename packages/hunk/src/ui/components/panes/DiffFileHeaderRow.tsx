import type { DiffFile } from "../../../core/changeset/model";
import { fileHeaderStats, fitFileHeaderLabel } from "../../lib/fileHeader";
import type { AppTheme } from "../../themes";

interface DiffFileHeaderRowProps {
  file: DiffFile;
  headerLabelWidth: number;
  headerStatsWidth: number;
  theme: AppTheme;
  viewed?: boolean;
  onSelect?: () => void;
  onToggleViewed?: () => void;
}

/** Render one file header row in the review stream or sticky overlay. */
export function DiffFileHeaderRow({
  file,
  headerLabelWidth,
  headerStatsWidth,
  theme,
  viewed = false,
  onSelect,
  onToggleViewed,
}: DiffFileHeaderRowProps) {
  const { additionsText, deletionsText } = fileHeaderStats(file);
  const viewedPrefixWidth = viewed ? 2 : 0;
  const { filename, stateLabel } = fitFileHeaderLabel(
    file,
    Math.max(0, headerLabelWidth - viewedPrefixWidth),
  );

  return (
    <box
      style={{
        width: "100%",
        height: 1,
        flexShrink: 0,
        flexDirection: "row",
        justifyContent: "space-between",
        paddingLeft: 1,
        paddingRight: 1,
        backgroundColor: theme.panel,
      }}
      onMouseUp={onSelect}
    >
      {/* Clicking the file header jumps the main stream selection without collapsing to a single-file view. */}
      <box style={{ flexDirection: "row" }}>
        {viewed ? (
          <text
            fg={theme.badgeAdded}
            onMouseUp={
              onToggleViewed
                ? (event) => {
                    event.stopPropagation();
                    onToggleViewed();
                  }
                : undefined
            }
          >
            {"✓ "}
          </text>
        ) : null}
        <text fg={viewed ? theme.muted : theme.text}>{filename}</text>
        {stateLabel && <text fg={theme.muted}>{stateLabel}</text>}
      </box>
      <box
        style={{
          width: headerStatsWidth,
          height: 1,
          flexDirection: "row",
          justifyContent: "flex-end",
        }}
      >
        <text fg={theme.badgeAdded}>{additionsText}</text>
        <text fg={theme.muted}> </text>
        <text fg={theme.badgeRemoved}>{deletionsText}</text>
        <text fg={theme.muted}> </text>
      </box>
    </box>
  );
}
