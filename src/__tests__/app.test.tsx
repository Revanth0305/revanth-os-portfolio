import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'framer-motion';
import App from '../App';
import { PROJECTS, PROJECT_MAP } from '../data/projects';
import { PROFILE } from '../data/profile';
import { FALLBACK_TELEMETRY } from '../hooks/useTelemetry';

// Mock recharts ResponsiveContainer to avoid 0x0 size warnings in jsdom
vi.mock('recharts', async () => {
  const actual = await vi.importActual<typeof import('recharts')>('recharts');
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <div style={{ width: 600, height: 220 }}>{children}</div>
    ),
  };
});

function renderApp() {
  return render(
    <MotionConfig reducedMotion="always">
      <App />
    </MotionConfig>
  );
}

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(FALLBACK_TELEMETRY),
      })
    )
  );
});

describe('REVANTH.OS strict guardrails & verified data', () => {
  it('contains all 8 deployed systems and FleetWise strictly uses ?demo=1', () => {
    expect(PROJECTS).toHaveLength(8);
    expect(PROJECT_MAP.fleetwise.liveUrl).toBe('https://fleetwise-web-2wg3.onrender.com/?demo=1');
    expect(PROJECT_MAP.fleetwise.isPrivateRepo).toBe(true);
    expect(PROJECT_MAP.fleetwise.repoUrl).toBeUndefined();
  });

  it('uses exact verified LinkedIn, GitHub, and employer identity', () => {
    expect(PROFILE.linkedinUrl).toBe('https://www.linkedin.com/in/revanth-gowda-p-a66393288/');
    expect(PROFILE.githubUrl).toBe('https://github.com/Revanth0305');
    expect(PROFILE.experience.role).toBe('Business Development Associate');
    expect(PROFILE.experience.company).toBe('Accrete Globus Technology Pvt. Ltd. (SixOrbit ERP)');
    expect(PROFILE.experience.period).toBe('Mar 2026 – Present');
  });

  it('never leaks any login URL or password wording in project records', () => {
    const serialized = JSON.stringify(PROJECTS).toLowerCase();
    expect(serialized).not.toContain('demo password');
    expect(serialized).not.toContain('/login');
  });
});

describe('REVANTH.OS interactive flows', () => {
  it('renders Control Plane Mode with 8 systems and switches to 60s Recruiter View', async () => {
    const user = userEvent.setup();
    renderApp();

    expect(screen.getByRole('heading', { name: /Interactive System Topology/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Measured Engineering Transformations/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Business Development Associate/i).length).toBeGreaterThanOrEqual(1);

    await user.click(screen.getByRole('tab', { name: /60s View/i }));
    await waitFor(() => {
      expect(screen.getByText(/60s Recruiter Fast-Track/i)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /Download 1-Page Resume/i })).toHaveAttribute(
      'href',
      PROFILE.resumePdfUrl
    );
  });

  it('opens Blueprint Inspector Drawer for FleetWise and closes with Escape', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /Inspect Flagship: FleetWise/i }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(/Why UUID-ordered PESSIMISTIC_WRITE row locks/i)).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /Instant Browser Demo \(\?demo=1\)/i })).toHaveAttribute(
      'href',
      'https://fleetwise-web-2wg3.onrender.com/?demo=1'
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  }, 15000);

  it('executes interactive CLI commands including sudo hire revanth', async () => {
    const user = userEvent.setup();
    renderApp();

    const input = screen.getByLabelText(/Terminal command input/i);
    await user.type(input, 'ls projects{enter}');
    const log = screen.getByRole('log');
    expect(within(log).getByText(/SYS-01\s+FleetWise/i)).toBeInTheDocument();
    expect(within(log).getByText(/SYS-08\s+AI Dev Workspace/i)).toBeInTheDocument();

    await user.type(input, 'sudo hire revanth{enter}');
    expect(await within(log).findByText(/Handshake accepted!/i)).toBeInTheDocument();
    expect(await screen.findByRole('dialog', { name: /Hire or Reach Out/i })).toBeInTheDocument();
  }, 15000);

  it('opens Ctrl+K command palette on shortcut', async () => {
    renderApp();
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    await waitFor(() => {
      expect(screen.getByRole('dialog', { name: /Command palette/i })).toBeInTheDocument();
    });
    expect(screen.getByPlaceholderText(/Jump to a system/i)).toBeInTheDocument();
  });
});
