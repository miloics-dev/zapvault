import { useEffect, useMemo, useState } from "react";
import { AppShell } from "../components/layout/AppShell";
import { DashboardView } from "../features/conversations/DashboardView";
import { ImportConversationView } from "../features/import/ImportConversationView";
import { ConversationsView } from "../features/conversations/ConversationsView";
import { ConversationViewer } from "../features/conversations/ConversationViewer";
import { TagsView } from "../features/tags/TagsView";
import { AiAnalysisView } from "../features/ai-analysis/AiAnalysisView";
import { PrivacySettingsView } from "../features/privacy/PrivacySettingsView";
import { buildDashboardStats, createConversationFromMessages, mockConversations } from "../lib/mock-data/conversations";
import type { ViewId } from "./navigation";
import type { Conversation, Message } from "../types/domain";

export const App = () => {
  const [activeView, setActiveView] = useState<ViewId>("dashboard");
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [selectedConversationId, setSelectedConversationId] = useState<string | undefined>(mockConversations[0]?.id);

  useEffect(() => {
    document.documentElement.dataset.zapvaultReady = "true";
  }, []);

  const stats = useMemo(() => buildDashboardStats(conversations), [conversations]);
  const selectedConversation = conversations.find((conversation) => conversation.id === selectedConversationId);

  const openConversation = (conversationId: string) => {
    setSelectedConversationId(conversationId);
    setActiveView("viewer");
  };

  const handleImportComplete = (title: string, sourceFile: string, messages: Message[]) => {
    const importedConversation = createConversationFromMessages(title, sourceFile, messages);
    setConversations((currentConversations) => [importedConversation, ...currentConversations]);
    setSelectedConversationId(importedConversation.id);
    setActiveView("viewer");
  };

  const handleRenameConversation = (conversationId: string, title: string) => {
    setConversations((currentConversations) =>
      currentConversations.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, title } : conversation,
      ),
    );
  };

  const renderActiveView = () => {
    switch (activeView) {
      case "dashboard":
        return (
          <DashboardView
            conversations={conversations}
            onNavigate={setActiveView}
            onSelectConversation={openConversation}
            stats={stats}
          />
        );
      case "import":
        return <ImportConversationView onImportComplete={handleImportComplete} />;
      case "library":
        return (
          <ConversationsView
            conversations={conversations}
            onSelectConversation={openConversation}
            selectedConversationId={selectedConversationId}
          />
        );
      case "viewer":
        return (
          <ConversationViewer
            conversation={selectedConversation}
            onOpenLibrary={() => setActiveView("library")}
            onRenameConversation={handleRenameConversation}
          />
        );
      case "tags":
        return <TagsView conversations={conversations} />;
      case "ai":
        return <AiAnalysisView />;
      case "privacy":
        return <PrivacySettingsView />;
      default:
        return null;
    }
  };

  return (
    <AppShell activeView={activeView} onNavigate={setActiveView}>
      {renderActiveView()}
    </AppShell>
  );
};
