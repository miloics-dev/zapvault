import { Tags } from "lucide-react";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { Panel } from "../../components/ui/Panel";
import { TAGS } from "../../lib/constants/tags";
import type { Conversation } from "../../types/domain";

interface TagsViewProps {
  conversations: Conversation[];
}

export const TagsView = ({ conversations }: TagsViewProps) => (
  <div className="space-y-8">
    <SectionHeader
      eyebrow="Organizacao"
      title="Sistema de tags"
      description="Tags ja possuem tipo, cor e estrutura para associacao com conversas agora e com mensagens especificas em uma fase futura."
    />

    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {TAGS.map((tag) => {
        const usageCount = conversations.filter((conversation) => conversation.tags.includes(tag.id)).length;

        return (
          <Panel key={tag.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-white/[0.04]">
                <Tags size={21} style={{ color: tag.accent }} />
              </span>
              <span className="rounded-md border border-white/10 bg-br-black/50 px-2 py-1 font-mono text-xs text-br-silver">
                {usageCount} conversa(s)
              </span>
            </div>
            <h2 className="mt-5 font-display text-xl text-br-white">{tag.label}</h2>
            <p className="mt-2 text-sm leading-6 text-br-silver">{tag.description}</p>
            <div className="mt-5 h-1 rounded-full bg-white/8">
              <div
                className="h-1 rounded-full"
                style={{
                  width: `${Math.min(100, usageCount * 34)}%`,
                  backgroundColor: tag.accent,
                  boxShadow: `0 0 18px ${tag.accent}55`,
                }}
              />
            </div>
          </Panel>
        );
      })}
    </div>
  </div>
);
