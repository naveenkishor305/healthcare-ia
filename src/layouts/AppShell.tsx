import { useState } from "react";
import {
  BedDouble,
  BookOpen,
  CalendarClock,
  FlaskConical,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Pill,
  ReceiptText,
  Repeat,
  Scissors,
  ShieldCheck,
  Siren,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ROLE_DEFS, hasPermission, type Permission, type RoleId } from "../data/roles";
import { useSession } from "../state/SessionContext";

interface NavItem {
  to: string;
  label: string;
  icon: typeof Users;
  permission?: Permission;
  end?: boolean;
}

/**
 * Navigation grouped by care domain (IA: system → workspace → patient →
 * task), mirroring the research pack's D01–D06 + governance structure
 * instead of a flat module list. Groups with no visible items for the
 * active role are hidden entirely.
 */
const NAV_GROUPS: Array<{ label: string; items: NavItem[] }> = [
  {
    label: "Care delivery",
    items: [
      { to: "/app", label: "Overview", icon: LayoutDashboard, end: true },
      { to: "/app/patients", label: "Patients", icon: Users, permission: "patients.view" },
      { to: "/app/scheduling", label: "Scheduling", icon: CalendarClock, permission: "scheduling.view" },
      { to: "/app/clinical", label: "Clinical", icon: Stethoscope, permission: "clinical.view" },
    ],
  },
  {
    label: "Urgent, inpatient & surgical",
    items: [
      { to: "/app/emergency", label: "Emergency", icon: Siren, permission: "emergency.view" },
      { to: "/app/inpatient", label: "Inpatient", icon: BedDouble, permission: "inpatient.view" },
      { to: "/app/surgical", label: "Surgical & ICU", icon: Scissors, permission: "surgical.view" },
      { to: "/app/diagnostics", label: "Diagnostics", icon: FlaskConical, permission: "diagnostics.view" },
    ],
  },
  {
    label: "Support & business",
    items: [
      { to: "/app/pharmacy", label: "Pharmacy", icon: Pill, permission: "pharmacy.view" },
      { to: "/app/billing", label: "Billing", icon: ReceiptText, permission: "billing.view" },
    ],
  },
  {
    label: "Governance",
    items: [
      { to: "/app/settings", label: "Administration", icon: ShieldCheck, permission: "system.settings" },
      { to: "/research", label: "Research pack", icon: BookOpen },
      { to: "/", label: "Intro & home", icon: Home },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { role, signOut, switchRole } = useSession();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const activeRole: RoleId = role ?? "receptionist";
  const roleDef = ROLE_DEFS[activeRole];
  const visibleGroups = NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter(
      (item) => !item.permission || hasPermission(activeRole, item.permission),
    ),
  })).filter((group) => group.items.length > 0);

  function handleSignOut() {
    signOut();
    navigate("/login", { replace: true });
  }

  function handleSwitchRole(next: RoleId) {
    switchRole(next);
    setSwitcherOpen(false);
    navigate("/app");
  }

  return (
    <div className="app-shell">
      <header className="app-topbar">
        <button
          type="button"
          className="spine-icon-button topbar-menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <Link to="/app" className="app-brand">
          <strong>Hospital OS</strong>
          <span>Spine</span>
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <span
            className="spine-badge"
            data-tone="information"
            title="Prototype build running on local demo data"
          >
            Prototype
          </span>
          <span className="hidden text-xs text-[color:var(--ink-tertiary)] sm:inline">
            {roleDef.designation}
          </span>
        </div>
      </header>

      <div className="app-body">
        <nav
          className={`app-sidebar${menuOpen ? " max-md:flex! max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:top-[57px] max-md:z-50 max-md:shadow-2xl" : ""}`}
          aria-label="Primary"
        >
          {visibleGroups.map((group) => (
            <div key={group.label}>
              <p className="app-sidebar-group">{group.label}</p>
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className="spine-nav-item"
                  onClick={() => setMenuOpen(false)}
                >
                  <item.icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}

          <div className="mt-auto pt-6 border-t border-[color:var(--border-subtle)] mt-6">
            <p className="px-2.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-[color:var(--ink-tertiary)]">
              Signed in as
            </p>
            <div className="rounded-lg bg-[color:var(--surface-subtle)] p-3">
              <p className="text-sm font-semibold text-[color:var(--ink-primary)]">{roleDef.name}</p>
              <p className="text-xs text-[color:var(--ink-tertiary)]">{roleDef.designation}</p>

              {switcherOpen && (
                <div className="mt-2 flex flex-col gap-0.5" role="menu" aria-label="Switch role">
                  {(Object.keys(ROLE_DEFS) as RoleId[])
                    .filter((r) => r !== activeRole)
                    .map((r) => (
                      <button
                        key={r}
                        type="button"
                        role="menuitem"
                        className="rounded-md px-2 py-1.5 text-left text-xs font-medium text-[color:var(--action)] hover:bg-[color:var(--surface)]"
                        onClick={() => handleSwitchRole(r)}
                      >
                        Switch to {ROLE_DEFS[r].name}
                      </button>
                    ))}
                </div>
              )}

              <div className="mt-2 flex items-center gap-1">
                <button
                  type="button"
                  aria-expanded={switcherOpen}
                  className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium text-[color:var(--ink-secondary)] hover:text-[color:var(--ink-primary)]"
                  onClick={() => setSwitcherOpen((v) => !v)}
                >
                  <Repeat size={12} aria-hidden="true" /> Switch role
                </button>
                <span aria-hidden="true" className="text-[color:var(--border-default)]">|</span>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium text-[color:var(--error)] hover:bg-[color:var(--error-surface)]"
                  onClick={handleSignOut}
                >
                  <LogOut size={12} aria-hidden="true" /> Sign out
                </button>
              </div>
            </div>
          </div>
        </nav>

        <main className="app-main">{children}</main>
      </div>
    </div>
  );
}
