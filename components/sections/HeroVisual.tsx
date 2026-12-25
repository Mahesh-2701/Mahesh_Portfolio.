/*
 * From Uiverse.io by mymiamo - https://uiverse.io/mymiamo/quiet-dragon-5
 * MIT License, Copyright (c) mymiamo (Eray Durupınar)
 */
"use client";

import { useState } from "react";
import { useCodeWriting } from "@animate-ui/react/primitives/code-block";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { CodeBlockCopyButton } from "../ui/code-block";
import "../ui/MacCodeCard.css";

interface CodeTab {
  id: string;
  tag: string;
  title: string;
  description: string;
  code: string;
}

const tabs: CodeTab[] = [
  {
    id: "ai",
    tag: "AI WORKFLOW",
    title: "AI Workflow Engine",
    description:
      "Contextual RAG & Agentic AI pipeline powering production web and mobile apps.",
    code: [
      'import { supabase } from "@core/db";',
      'import { agent } from "@ai/engine";',
      "",
      "export async function runAI(ctx: Context) {",
      '  const hits = await supabase.rpc("match", {',
      "    vector: await embed(ctx.query),",
      "    threshold: 0.88,",
      "  });",
      "  return agent.run({ context: hits });",
      "}",
    ].join("\n"),
  },
  {
    id: "backend",
    tag: "NESTJS API",
    title: "Low-Latency Streaming API",
    description:
      "Modular NestJS & PostgreSQL microservices for multilingual OTT media delivery.",
    code: [
      '@Controller("api/v1/streams")',
      "export class StreamController {",
      '  @Get(":id/manifest")',
      '  async getManifest(@Param("id") id: string) {',
      "    const tracks = await this.catalog.fetchTracks(id);",
      "    return this.streamService.composeHls(tracks);",
      "  }",
      "}",
    ].join("\n"),
  },
  {
    id: "database",
    tag: "POSTGRES RLS",
    title: "Multi-Tenant Vector Schema",
    description:
      "PostgreSQL pgvector indexing paired with strict Row-Level Security policies.",
    code: [
      "CREATE TABLE reflection_sessions (",
      "  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),",
      "  user_id UUID REFERENCES auth.users(id),",
      "  embedding vector(1536)",
      ");",
      "CREATE POLICY user_privacy ON reflection_sessions",
      "  FOR ALL USING (auth.uid() = user_id);",
    ].join("\n"),
  },
];

export default function HeroVisual() {
  const [activeTabId, setActiveTabId] = useState<string>("ai");
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const { ref: codeRef, code: writtenCode } = useCodeWriting<HTMLDivElement>(
    activeTab.code,
    {
      duration: 2600,
      cadence: "natural",
      inView: true,
      inViewOnce: true,
    }
  );

  return (
    <Tilt maxTilt={5} perspective={1000} style={{ width: "100%" }}>
      <TiltContent style={{ width: "100%" }}>
        <div className="uiverse-mac-card" ref={codeRef}>
          {/* Mac Traffic Lights + Copy */}
          <div className="uiverse-mac-card__header">
            <div className="uiverse-mac-card__dots">
              <span className="uiverse-mac-card__dot uiverse-mac-card__dot--red" />
              <span className="uiverse-mac-card__dot uiverse-mac-card__dot--yellow" />
              <span className="uiverse-mac-card__dot uiverse-mac-card__dot--green" />
            </div>
            <CodeBlockCopyButton value={activeTab.code} />
          </div>

          <span className="uiverse-mac-card__title">{activeTab.title}</span>
          <p className="uiverse-mac-card__description">
            {activeTab.description}
          </p>

          <div className="uiverse-mac-card__tags">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`uiverse-mac-card__tag ${
                  activeTabId === tab.id ? "uiverse-mac-card__tag--active" : ""
                }`.trim()}
              >
                {tab.tag}
              </button>
            ))}
          </div>

          <div className="uiverse-mac-card__editor">
            <pre>
              <code>{writtenCode}</code>
            </pre>
          </div>
        </div>
      </TiltContent>
    </Tilt>
  );
}
