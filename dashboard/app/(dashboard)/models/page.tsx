"use client";

import { motion } from "framer-motion";
import { ModelGrid } from "@/components/models/ModelGrid";
import { MOCK_MODELS } from "@/lib/mock-data";
import { useMode } from "@/lib/mode-context";
import { Award, ShieldCheck } from "lucide-react";
import { getMetricStatus } from "@/lib/ui-helpers";

export default function ModelsPage() {
  const { mode } = useMode();
  const production = MOCK_MODELS.find((m) => m.stage === "Production");

  return (
    <div className="space-y-8">
      {/* Page Header (32px - 36px title, muted subtitle with text-balance) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
              style={{ background: "var(--accent-muted)", color: "var(--accent)" }}
            >
              MLflow Registry
            </span>
            <span className="text-[11px] font-mono text-emerald-500 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Registry Synchronized
            </span>
          </div>
          <h1
            className="text-[32px] lg:text-[36px] font-semibold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Model Registry
          </h1>
          <p className="text-[15px] mt-1.5 max-w-2xl leading-relaxed text-balance" style={{ color: "var(--text-muted)" }}>
            {mode === "telemetry"
              ? "Comprehensive catalog of credit score cards, model lineages, calibration curves, and deployment stages."
              : `${MOCK_MODELS.length} model artifacts tracked in MLflow. Active production champion: ${production?.name} v${production?.version}.`}
          </p>
        </div>

        {/* Sync Status Badge (max-w-xs, no overflow) */}
        <div
          className="hidden lg:flex items-center gap-3 p-4 rounded-2xl border max-w-xs shrink-0 overflow-hidden"
          style={{ background: "var(--surface-raised)", borderColor: "var(--border-color)" }}
        >
          <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
          <div className="text-xs min-w-0">
            <p className="font-bold text-sm truncate" style={{ color: "var(--text-primary)" }}>
              Canary Deployment Guard
            </p>
            <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
              Automated Rollback Armed
            </p>
          </div>
        </div>
      </div>

      {/* Champion Hero Card — gradient treatment matching reference design */}
      {production && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="rounded-3xl overflow-hidden relative"
          style={{
            background: "linear-gradient(135deg, #1a56db 0%, #2D60FF 40%, #539BFF 100%)",
            minHeight: "220px",
            boxShadow: "0 8px 32px rgba(45, 96, 255, 0.28)",
          }}
        >
          {/* Decorative chip shape top-right */}
          <div
            className="absolute top-0 right-0 w-40 h-40 opacity-10 pointer-events-none"
            aria-hidden="true"
            style={{
              background: "radial-gradient(circle at 70% 30%, white 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-6 right-6 w-14 h-10 rounded-lg opacity-20 pointer-events-none border-2 border-white"
            aria-hidden="true"
            style={{ background: "rgba(255,255,255,0.1)" }}
          />

          {/* Card Content */}
          <div className="p-7 flex flex-col h-full" style={{ minHeight: "220px" }}>
            {/* Top row: status label + run ID */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                  Currently in Production
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-bold"
                  style={{ background: "rgba(255,255,255,0.2)", color: "white" }}>
                  Traffic: 100%
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono shrink-0" style={{ color: "rgba(255,255,255,0.65)" }}>
                <span>Run ID:</span>
                <span className="font-bold px-2 py-0.5 rounded-md" style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
                  {production.run_id}
                </span>
              </div>
            </div>

            {/* Model name + description */}
            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(255,255,255,0.18)" }}>
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h2 className="text-2xl font-bold tracking-tight font-mono text-white">
                    {production.name}
                  </h2>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg font-bold"
                    style={{ background: "rgba(255,255,255,0.22)", color: "white" }}>
                    v{production.version}
                  </span>
                </div>
                <p className="text-sm mt-1 leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
                  {production.description}
                </p>
              </div>
            </div>

            {/* Translucent footer strip — metrics */}
            <div className="mt-auto -mx-7 -mb-7 px-7 py-4 flex items-center gap-6"
              style={{ background: "rgba(255,255,255,0.14)", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
              {[
                { label: "ROC-AUC", val: production.metrics.roc_auc.toFixed(3), metric: "auc" as const, value: production.metrics.roc_auc },
                { label: "Gini Index", val: production.metrics.gini.toFixed(3), metric: "gini" as const, value: production.metrics.gini },
                { label: "ECE Calibration", val: production.metrics.ece.toFixed(3), metric: "ece" as const, value: production.metrics.ece },
              ].map(({ label, val, metric, value }, i) => {
                const status = getMetricStatus(metric, value);
                const isGood = status === "pass" || status === "neutral";
                return (
                  <div key={label} className={`flex flex-col ${i > 0 ? "pl-6 border-l border-white/20" : ""}`}>
                    <span className="text-[10px] uppercase font-bold tracking-wider mb-1" style={{ color: "rgba(255,255,255,0.65)" }}>
                      {label}
                    </span>
                    <span className="text-2xl font-bold font-mono tabular-nums"
                      style={{ color: isGood ? "white" : "#fca5a5" }}>
                      {val}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* Models Grid Section */}
      <ModelGrid models={MOCK_MODELS} />
    </div>
  );
}
