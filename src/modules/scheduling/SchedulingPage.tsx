import { useMemo, useState } from "react";
import { CalendarClock, Check } from "lucide-react";
import {
  Alert,
  Button,
  MetricTile,
  Panel,
  PanelBody,
  QueueTokenBoard,
  SlotGrid,
  StatusBadge,
  SystemState,
  type ResourceRow,
} from "../../design-system";
import { INITIAL_QUEUE_TOKENS, INITIAL_SCHEDULE } from "../../data/mock-operations";
import { ROLE_DEFS, hasPermission, type Permission } from "../../data/roles";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useToast } from "../../state/ToastContext";
import { fullName } from "../../utils/format";

/**
 * Scheduling & patient access workspace (M01/M02 in the registry).
 * Implements WF-001–WF-034 territory: online/walk-in booking, slot
 * holds, queue tokens and check-in. Slot selection is stateful:
 * picking an available slot and confirming books it for the chosen
 * demo patient (local state only — resets on reload).
 */
export function SchedulingPage() {
  const { role } = useSession();
  const { patients } = usePatients();
  const { showToast } = useToast();
  const [schedule, setSchedule] = useState<ResourceRow[]>(INITIAL_SCHEDULE);
  const [selected, setSelected] = useState<{ resourceId: string; slotId: string } | null>(null);
  const [bookPatientMrn, setBookPatientMrn] = useState("");

  const activeRole = role ?? "receptionist";
  const can = (p: Permission) => hasPermission(activeRole, p);

  const availableCount = useMemo(
    () =>
      schedule.flatMap((r) => r.slots).filter((s) => s.status === "available" || s.status === "selected").length,
    [schedule],
  );

  const waitingCount = INITIAL_QUEUE_TOKENS.filter((t) => t.status === "waiting").length;

  if (!can("scheduling.view")) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Scheduling is restricted for your role"
          description="Your role can view patients but cannot open the appointment book. Ask front office or an administrator to book for you."
        />
      </div>
    );
  }

  function handleSlotClick(resourceId: string, slotId: string) {
    setSchedule((prev) =>
      prev.map((r) => ({
        ...r,
        slots: r.slots.map((s) => {
          if (r.id !== resourceId) return s.status === "selected" ? { ...s, status: "available" as const } : s;
          if (s.id === slotId) {
            if (s.status === "booked") return s;
            return { ...s, status: s.status === "selected" ? ("available" as const) : ("selected" as const) };
          }
          return s.status === "selected" ? { ...s, status: "available" as const } : s;
        }),
      })),
    );
    setSelected((prev) =>
      prev?.resourceId === resourceId && prev?.slotId === slotId ? null : { resourceId, slotId },
    );
    setBookPatientMrn("");
  }

  function handleConfirmBooking() {
    if (!selected || !bookPatientMrn) return;
    const resource = schedule.find((r) => r.id === selected.resourceId);
    const slot = resource?.slots.find((s) => s.id === selected.slotId);
    const patient = patients.find((p) => p.mrn === bookPatientMrn);
    if (!resource || !slot || !patient) return;
    const label = `${patient.firstName.charAt(0)}. ${patient.lastName}`;
    setSchedule((prev) =>
      prev.map((r) =>
        r.id !== selected.resourceId
          ? r
          : {
              ...r,
              slots: r.slots.map((s) =>
                s.id === selected.slotId ? { ...s, status: "booked" as const, label } : s,
              ),
            },
      ),
    );
    showToast(`Booked ${fullName(patient)} · ${resource.name} at ${slot.time}.`);
    setSelected(null);
    setBookPatientMrn("");
  }

  return (
    <div className="app-page">
      <div className="page-header">
        <div>
          <h1 className="page-title row" style={{ gap: 8 }}>
            <CalendarClock size={20} aria-hidden="true" /> Scheduling &amp; patient access
          </h1>
          <p className="page-subtitle">
            Appointment book, slot holds and walk-in queue · Implements WF-001–WF-034 (D01 · M01/M02)
          </p>
        </div>
        <StatusBadge tone="information" showDot>
          Registry: SCR-PLT-100 Token &amp; Queue Entry
        </StatusBadge>
      </div>

      <div className="stat-grid" style={{ marginBottom: 16 }}>
        <MetricTile label="Available slots today (demo)" value={String(availableCount)} />
        <MetricTile label="Waiting in queue" value={String(waitingCount)} />
        <MetricTile label="Token now called" value={INITIAL_QUEUE_TOKENS.find((t) => t.status === "called")?.token ?? "—"} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 16,
          alignItems: "start",
        }}
      >
        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label row" style={{ marginTop: 0, gap: 6 }}>
              <CalendarClock size={12} aria-hidden="true" /> Today&apos;s appointment book
            </p>
            <SlotGrid resources={schedule} onSlotClick={handleSlotClick} />
            <p className="m-0 mt-3 text-xs text-[color:var(--ink-tertiary)]">
              Select an available slot to hold it, then confirm the patient. Booked slots keep the
              patient identity attached (Spine: identity before action).
            </p>
          </PanelBody>
        </Panel>

        <div className="stack" style={{ gap: 16 }}>
          <Panel elevation="flat">
            <PanelBody>
              <p className="section-label" style={{ marginTop: 0 }}>
                Hold &amp; confirm
              </p>
              {selected ? (
                <div className="stack" style={{ gap: 12 }}>
                  <p className="m-0 text-sm text-[color:var(--ink-secondary)]">
                    Holding{" "}
                    <strong className="text-[color:var(--ink-primary)]">
                      {schedule.find((r) => r.id === selected.resourceId)?.name} ·{" "}
                      {schedule
                        .find((r) => r.id === selected.resourceId)
                        ?.slots.find((s) => s.id === selected.slotId)?.time}
                    </strong>
                    . The hold is released if you select another slot.
                  </p>
                  <div className="toolbar-search" style={{ maxWidth: "none" }}>
                    <label className="sr-only" htmlFor="scheduling-patient">
                      Patient to book
                    </label>
                    <select
                      id="scheduling-patient"
                      className="toolbar-select"
                      style={{ width: "100%" }}
                      value={bookPatientMrn}
                      onChange={(e) => setBookPatientMrn(e.target.value)}
                    >
                      <option value="">Select demo patient…</option>
                      {patients
                        .filter((p) => !p.archived)
                        .map((p) => (
                          <option key={p.mrn} value={p.mrn}>
                            {fullName(p)} · {p.mrn}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className="row-wrap">
                    <Button
                      size="sm"
                      disabled={!bookPatientMrn || !can("scheduling.manage")}
                      onClick={handleConfirmBooking}
                      startIcon={<Check size={14} aria-hidden="true" />}
                    >
                      Confirm booking
                    </Button>
                    <button
                      type="button"
                      className="spine-button"
                      data-variant="tertiary"
                      data-size="sm"
                      onClick={() => handleSlotClick(selected.resourceId, selected.slotId)}
                    >
                      Release hold
                    </button>
                  </div>
                  {!can("scheduling.manage") ? (
                    <p className="m-0 text-xs text-[color:var(--warning)]">
                      Your role ({ROLE_DEFS[activeRole].name}) can view the book but cannot book.
                      Front office confirms appointments.
                    </p>
                  ) : null}
                </div>
              ) : (
                <Alert tone="information" title="No slot held">
                  Select an available slot in the appointment book to place a hold and book a
                  patient into it.
                </Alert>
              )}
            </PanelBody>
          </Panel>

          <Panel elevation="flat">
            <PanelBody>
              <p className="section-label" style={{ marginTop: 0 }}>
                Walk-in queue · Token board
              </p>
              <QueueTokenBoard tokens={INITIAL_QUEUE_TOKENS} />
            </PanelBody>
          </Panel>
        </div>
      </div>
    </div>
  );
}
