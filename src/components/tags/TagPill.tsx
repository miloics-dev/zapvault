import type { TagId } from "../../types/domain";
import { getTagById } from "../../lib/constants/tags";
import { cn } from "../../lib/utils/cn";

interface TagPillProps {
  tagId: TagId;
  active?: boolean;
  compact?: boolean;
}

export const TagPill = ({ tagId, active = true, compact = false }: TagPillProps) => {
  const tag = getTagById(tagId);

  if (!tag) {
    return null;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-md border font-mono uppercase",
        compact ? "px-2 py-1 text-[10px]" : "px-3 py-1.5 text-xs",
        active ? "border-white/12 bg-white/[0.04] text-br-white" : "border-white/8 text-br-silver/50",
      )}
      style={{ boxShadow: active ? `inset 2px 0 0 ${tag.accent}` : undefined }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tag.accent }} />
      {tag.label}
    </span>
  );
};
