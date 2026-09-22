import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ChevronRight, Search, UserPlus } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Button,
  StatusBadge,
  SystemState,
} from "../../design-system";
import { DOCTORS, doctorById } from "../../data/staff";
import { hasPermission } from "../../data/roles";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import type { Gender, PatientStatus } from "../../types/patient";
import {
  PATIENT_STATUS_LABELS,
  PATIENT_STATUS_TONES,
  calculateAge,
  formatRelativeDay,
  fullName,
  initialsOf,
} from "../../utils/format";

type SortKey = "name" | "age" | "lastVisit";
type SortDir = "asc" | "desc";

const PAGE_SIZE = 8;

const GENDER_LABELS: Record<Gender, string> = {
  female: "Female",
  male: "Male",
  other: "Other",
};

export function PatientListPage() {
  const navigate = useNavigate();
  const { role } = useSession();
  const { patients, loading } = usePatients();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [statusFilter, setStatusFilter] = useState<PatientStatus | "all">("all");
  const [genderFilter, setGenderFilter] = useState<Gender | "all">("all");
  const [doctorFilter, setDoctorFilter] = useState<string>("all");
  const [showArchived, setShowArchived] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("lastVisit");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const [lastLinkedQuery, setLastLinkedQuery] = useState(
    () => searchParams.get("q") ?? "",
  );

  // Deep-link support: /app/patients?q=... (topbar search links here).
  // Applied during render so a changed param updates state immediately.
  const linkedQuery = searchParams.get("q");
  if (linkedQuery !== null && linkedQuery !== lastLinkedQuery) {
    setLastLinkedQuery(linkedQuery);
    setQuery(linkedQuery);
    setPage(1);
  }

  const canRegister = hasPermission(role ?? "receptionist", "patients.register");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = patients.filter((p) => {
      if (!showArchived && p.archived) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (genderFilter !== "all" && p.gender !== genderFilter) return false;
      if (doctorFilter !== "all" && p.assignedDoctorId !== doctorFilter) return false;
      if (!q) return true;
      return (
        fullName(p).toLowerCase().includes(q) ||
        p.mrn.toLowerCase().includes(q) ||
        p.phone.replace(/\s/g, "").includes(q.replace(/\s/g, ""))
      );
    });

    list = [...list].sort((a, b) => {
      let cmp: number;
      if (sortKey === "name") {
        cmp = fullName(a).localeCompare(fullName(b));
      } else if (sortKey === "age") {
        cmp = calculateAge(a.dateOfBirth) - calculateAge(b.dateOfBirth);
      } else {
        cmp = a.lastVisitAt.localeCompare(b.lastVisitAt);
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return list;
  }, [patients, query, statusFilter, genderFilter, doctorFilter, sortKey, sortDir, showArchived]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const activeFilters =
    (statusFilter !== "all" ? 1 : 0) +
    (genderFilter !== "all" ? 1 : 0) +
    (doctorFilter !== "all" ? 1 : 0);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "name" ? "asc" : "desc");
    }
  }

  function updateQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  function updateStatusFilter(value: PatientStatus | "all") {
    setStatusFilter(value);
    setPage(1);
  }

  function updateGenderFilter(value: Gender | "all") {
    setGenderFilter(value);
    setPage(1);
  }

  function updateDoctorFilter(value: string) {
    setDoctorFilter(value);
    setPage(1);
  }

  function clearFilters() {
    setQuery("");
    setStatusFilter("all");
    setGenderFilter("all");
    setDoctorFilter("all");
    setPage(1);
  }

  const hasAnyFilter = query.trim() !== "" || activeFilters > 0;

  return (
    <div className="app-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Patients</h1>
          <p className="page-subtitle">
            Master patient index — search, filter and open patient records.
          </p>
        </div>
        {canRegister ? (
          <Link
            to="/app/patients/register"
            className="spine-button"
            data-variant="primary"
          >
            <UserPlus size={15} aria-hidden="true" />
            <span>Register patient</span>
          </Link>
        ) : null}
      </div>

      <div className="list-toolbar">
        <div className="toolbar-search">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={query}
            placeholder="Search name, MRN or phone…"
            aria-label="Search patients by name, medical record number or phone"
            onChange={(e) => updateQuery(e.target.value)}
          />
        </div>

        <select
          className="toolbar-select"
          value={statusFilter}
          aria-label="Filter by status"
          onChange={(e) => updateStatusFilter(e.target.value as PatientStatus | "all")}
        >
          <option value="all">All statuses</option>
          {(Object.keys(PATIENT_STATUS_LABELS) as PatientStatus[]).map((s) => (
            <option key={s} value={s}>{PATIENT_STATUS_LABELS[s]}</option>
          ))}
        </select>

        <select
          className="toolbar-select"
          value={genderFilter}
          aria-label="Filter by gender"
          onChange={(e) => updateGenderFilter(e.target.value as Gender | "all")}
        >
          <option value="all">All genders</option>
          {(Object.keys(GENDER_LABELS) as Gender[]).map((g) => (
            <option key={g} value={g}>{GENDER_LABELS[g]}</option>
          ))}
        </select>

        <select
          className="toolbar-select"
          value={doctorFilter}
          aria-label="Filter by assigned doctor"
          onChange={(e) => updateDoctorFilter(e.target.value)}
        >
          <option value="all">All doctors</option>
          {DOCTORS.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        {hasAnyFilter ? (
          <button
            type="button"
            className="spine-button"
            data-size="sm"
            onClick={clearFilters}
          >
            Clear
          </button>
        ) : null}

        <label className="row spine-checkbox-field" style={{ marginLeft: "auto", gap: 8 }}>
          <input
            id="show-archived"
            type="checkbox"
            className="spine-checkbox-field__input"
            checked={showArchived}
            onChange={(e) => {
              setShowArchived(e.target.checked);
              setPage(1);
            }}
          />
          <span className="spine-checkbox-field__label">
            Show archived
          </span>
        </label>
      </div>

      <p className="result-summary" role="status">
        {loading
          ? "Loading patient records…"
          : `${filtered.length} ${filtered.length === 1 ? "record" : "records"} found`}
        {!loading && hasAnyFilter ? " · filters applied" : ""}
      </p>

      {loading ? (
        <div className="table-scroll mt-4" aria-hidden="true">
          <table className="app-table">
            <tbody>
              {[0, 1, 2, 3, 4].map((i) => (
                <tr key={i}>
                  <td colSpan={6} style={{ padding: 0 }}>
                    <div
                      className="skeleton-line"
                      style={{ height: 40, margin: "8px 14px" }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-4">
          <SystemState
            kind={hasAnyFilter ? "no-results" : "empty"}
            title={
              hasAnyFilter
                ? "No patients match the current search"
                : "No patient records yet"
            }
            description={
              hasAnyFilter
                ? "Try a different spelling, or clear filters to see all records."
                : "Registered patients will appear here as soon as records are created."
            }
              action={
                hasAnyFilter ? (
                  <Button variant="secondary" onClick={clearFilters}>
                    Clear search and filters
                  </Button>
                ) : canRegister ? (
                <Link to="/app/patients/register" className="spine-button" data-variant="primary">
                  <span>Register first patient</span>
                </Link>
              ) : undefined
            }
          />
        </div>
      ) : (
        <>
          <div className="table-scroll">
            <table className="app-table">
              <thead>
                <tr>
                  <th style={{ minWidth: 220 }} aria-sort={sortKey === "name" ? (sortDir === "asc" ? "ascending" : "descending") : undefined}>
                    <button type="button" onClick={() => toggleSort("name")}>
                      Patient
                      {sortKey === "name" ? (
                        sortDir === "asc" ? <ArrowUp size={12} aria-label="ascending" /> : <ArrowDown size={12} aria-label="descending" />
                      ) : null}
                    </button>
                  </th>
                  <th style={{ width: 90 }} aria-sort={sortKey === "age" ? (sortDir === "asc" ? "ascending" : "descending") : undefined}>
                    <button type="button" onClick={() => toggleSort("age")}>
                      Age / Sex
                      {sortKey === "age" ? (
                        sortDir === "asc" ? <ArrowUp size={12} aria-label="ascending" /> : <ArrowDown size={12} aria-label="descending" />
                      ) : null}
                    </button>
                  </th>
                  <th style={{ width: 150 }}>Contact</th>
                  <th style={{ width: 130 }}>Status</th>
                  <th style={{ width: 190 }}>Assigned doctor</th>
                  <th style={{ width: 120 }} aria-sort={sortKey === "lastVisit" ? (sortDir === "asc" ? "ascending" : "descending") : undefined}>
                    <button type="button" onClick={() => toggleSort("lastVisit")}>
                      Last activity
                      {sortKey === "lastVisit" ? (
                        sortDir === "asc" ? <ArrowUp size={12} aria-label="ascending" /> : <ArrowDown size={12} aria-label="descending" />
                      ) : null}
                    </button>
                  </th>
                  <th style={{ width: 40 }}><span className="sr-only">Open</span></th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((p) => (
                  <tr
                    key={p.mrn}
                    data-clickable="true"
                    tabIndex={0}
                    onClick={() => navigate(`/app/patients/${p.mrn}`)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") navigate(`/app/patients/${p.mrn}`);
                    }}
                  >
                    <td>
                      <div className="flex items-center gap-3">
                        <span className="initials" aria-hidden="true">{initialsOf(p)}</span>
                        <span className="min-w-0">
                          <Link
                            to={`/app/patients/${p.mrn}`}
                            className="cell-strong cell-link block truncate"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {fullName(p)}
                          </Link>
                          <span className="row" style={{ gap: 6 }}>
                            <span className="mono-num text-xs text-[color:var(--ink-tertiary)]">
                              {p.mrn}
                            </span>
                            {p.archived ? (
                              <span className="spine-badge" data-tone="warning">
                                Archived
                              </span>
                            ) : null}
                          </span>
                        </span>
                      </div>
                    </td>
                    <td className="mono-num">
                      {calculateAge(p.dateOfBirth)} · {GENDER_LABELS[p.gender].charAt(0)}
                    </td>
                    <td className="whitespace-nowrap">{p.phone}</td>
                    <td>
                      <StatusBadge tone={PATIENT_STATUS_TONES[p.status]} showDot>
                        {PATIENT_STATUS_LABELS[p.status]}
                      </StatusBadge>
                    </td>
                    <td className="whitespace-nowrap">
                      {p.assignedDoctorId
                        ? doctorById(p.assignedDoctorId)?.name ?? "—"
                        : "Unassigned"}
                    </td>
                    <td>{formatRelativeDay(p.lastVisitAt)}</td>
                    <td>
                      <ChevronRight size={15} aria-hidden="true" className="text-[color:var(--ink-tertiary)]" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span className="result-summary">
              Showing {(safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="pagination-pages">
              <button
                type="button"
                className="pagination-page"
                disabled={safePage === 1}
                onClick={() => setPage(safePage - 1)}
                aria-label="Previous page"
              >
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  className="pagination-page"
                  aria-current={n === safePage}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                className="pagination-page"
                disabled={safePage === totalPages}
                onClick={() => setPage(safePage + 1)}
                aria-label="Next page"
              >
                ›
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
