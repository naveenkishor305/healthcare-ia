import { useState } from "react";
import { Activity, Check, GitBranch, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button } from "../../design-system";
import { LOGIN_ROLE_ORDER, ROLE_DEFS, type RoleId } from "../../data/roles";
import { useSession } from "../../state/SessionContext";

/**
 * Prototype sign-in: Login -> Select role -> Enter Hospital OS.
 * No authentication is performed; the selected role defines the
 * workspace experience and available actions.
 */
export function LoginPage() {
  const { signIn, isAuthenticated } = useSession();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<RoleId | null>(null);

  function handleContinue() {
    if (!selected) return;
    signIn(selected);
    navigate("/app", { replace: true });
  }

  return (
    <div className="login-layout">
      <aside className="login-brand">
        <div>
          <div className="row" style={{ gap: 10 }}>
            <Activity size={22} aria-hidden="true" />
            <span className="text-lg font-bold tracking-tight">Hospital OS</span>
          </div>
          <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[color:var(--ink-inverse-tertiary)]">
            Spine design system
          </p>
        </div>

        <div className="stack">
          <h1 className="m-0 text-2xl font-bold leading-snug tracking-tight text-[color:var(--ink-inverse)]">
            One patient. One record. Every role.
          </h1>
          <p className="m-0 max-w-md text-sm leading-relaxed text-[color:var(--ink-inverse-secondary)]">
            The clinical operations platform connecting registration,
            consultation, diagnostics, medication and billing around a single
            patient context.
          </p>
          <ul className="m-0 list-none space-y-2 p-0 text-sm text-[color:var(--ink-inverse-secondary)]">
            <li className="row"><ShieldCheck size={15} aria-hidden="true" /> Patient identity is preserved across every workflow</li>
            <li className="row"><ShieldCheck size={15} aria-hidden="true" /> Each role sees the actions relevant to its work</li>
            <li className="row"><ShieldCheck size={15} aria-hidden="true" /> Safety information is never colour-only</li>
          </ul>
        </div>

        <p className="m-0 text-xs text-[color:var(--ink-inverse-tertiary)]">
          Prototype build — demo data only, not production medical software.
        </p>
      </aside>

      <main className="login-panel">
        <div>
          <h2 className="m-0 text-xl font-bold tracking-tight text-[color:var(--ink-primary)]">
            Sign in to Hospital OS
          </h2>
          <p className="mt-1 text-sm text-[color:var(--ink-tertiary)]">
            Select the role you are working as today.
          </p>
        </div>

        <fieldset className="role-options border-0 p-0 m-0">
          <legend className="sr-only">Select your hospital role</legend>
          {LOGIN_ROLE_ORDER.map((roleId) => {
            const def = ROLE_DEFS[roleId];
            const checked = selected === roleId;
            return (
              <button
                key={roleId}
                type="button"
                role="radio"
                aria-checked={checked}
                data-checked={checked}
                className="role-option"
                onClick={() => setSelected(roleId)}
              >
                <span>
                  <span className="role-option-name block">{def.name}</span>
                  <span className="role-option-desc block">{def.description}</span>
                </span>
                {checked ? (
                  <span className="role-option-check">
                    <Check size={16} aria-hidden="true" />
                  </span>
                ) : null}
              </button>
            );
          })}
        </fieldset>

        <Alert tone="information" title="Prototype access">
          No password is required in this build. Your role selection shapes
          navigation and permissions for this session.
        </Alert>

        <Button
          fullWidth
          disabled={!selected}
          onClick={handleContinue}
        >
          Enter Hospital OS
        </Button>

        <div className="text-center">
          <Link
            to="/legacy"
            className="spine-button"
            data-variant="tertiary"
            data-size="sm"
            title="Open the preserved information-architecture research workspace"
          >
            <GitBranch size={14} aria-hidden="true" />
            <span>Open previous IA workspace</span>
          </Link>
          <span aria-hidden="true"> · </span>
          <Link
            to="/"
            className="spine-button"
            data-variant="tertiary"
            data-size="sm"
            title="Back to the Hospital OS intro"
          >
            <span>Back to intro</span>
          </Link>
        </div>

        {isAuthenticated ? (
          <p className="m-0 -mt-3 text-center text-xs text-[color:var(--ink-tertiary)]">
            You already have an active session; signing in again switches your
            workspace role.
          </p>
        ) : null}
      </main>
    </div>
  );
}
