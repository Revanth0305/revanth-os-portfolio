import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'framer-motion';
import App from '../App';
import { PROJECTS, PROJECT_MAP } from '../data/projects';
import { PROFILE } from '../data/profile';
import { FALLBACK_TELEMETRY } from '../hooks/useTelemetry';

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
  window.location.hash = '#/';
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

describe('Verified data & strict guardrails', () => {
  it('contains all 8 deployed systems and FleetWise strictly uses ?demo=1', () => {
    expect(PROJECTS).toHaveLength(8);
    expect(PROJECT_MAP.fleetwise.liveUrl).toBe('https://fleetwise-web-2wg3.onrender.com/?demo=1');
    expect(PROJECT_MAP.fleetwise.isPrivateRepo).toBe(true);
    expect(PROJECT_MAP.fleetwise.repoUrl).toBeUndefined();
  });

  it('uses exact verified LinkedIn, GitHub, employer, and final resume PDF', () => {
    expect(PROFILE.linkedinUrl).toBe('https://www.linkedin.com/in/revanth-gowda-p-a66393288/');
    expect(PROFILE.githubUrl).toBe('https://github.com/Revanth0305');
    expect(PROFILE.experience.role).toBe('Business Development Associate');
    expect(PROFILE.experience.company).toBe('Accrete Globus Technology Pvt. Ltd. (SixOrbit ERP)');
    expect(PROFILE.resumePdfUrl).toBe('/assets/Revanth_Gowda_P_Final.pdf');
  });

  it('never leaks any login URL or password wording in project records', () => {
    const serialized = JSON.stringify(PROJECTS).toLowerCase();
    expect(serialized).not.toContain('demo password');
    expect(serialized).not.toContain('/login');
  });
});

describe('Multi-view Dennis Snellenberg portfolio', () => {
  it('renders focused Home with hero, 4 Recent Work, light System Topology, and curved footer (zero duplicate WorkIndex)', () => {
    renderApp();
    expect(screen.getByText('© Code by Revanth')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Revanth Gowda P/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /About me/i })).toBeInTheDocument();
    expect(screen.getByText(/Recent Work/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /System Topology/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /More work/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Building real systems/i })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Let’s work/i })).toBeInTheDocument();
  });

  it('navigates to #/work via More work button, filters projects, and toggles List/Grid', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /More work/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Building real systems/i })).toBeInTheDocument();
    });

    const aiFilter = screen.getByRole('tab', { name: /AI & Computer Vision/i });
    await user.click(aiFilter);
    const workSection = document.getElementById('work')!;
    expect(within(workSection).getByText('DermaLens AI')).toBeInTheDocument();
    expect(within(workSection).queryByText('FleetWise')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Grid view/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Grid view/i })).toHaveAttribute('aria-pressed', 'true');
    });
  }, 15000);

  it('navigates to #/about via About me button and displays SixOrbit ERP + resume PDF', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /About me/i }));
    expect(
      await screen.findByText(/Accrete Globus Technology Pvt\. Ltd\. \(SixOrbit ERP\)/i, {}, { timeout: 3000 })
    ).toBeInTheDocument();
  }, 15000);

  it('opens Case Study Drawer for FleetWise and Contact modal with Web3Forms', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getAllByRole('button', { name: /FleetWise/i })[0]);
    const dialog = await screen.findByRole('dialog', {}, { timeout: 3000 });
    expect(within(dialog).getByText(/Why UUID-ordered PESSIMISTIC_WRITE row locks/i)).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /Instant Browser Demo \(\?demo=1\)/i })).toHaveAttribute(
      'href',
      'https://fleetwise-web-2wg3.onrender.com/?demo=1'
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /Get in touch/i }));
    const contactDialog = await screen.findByRole('dialog', { name: /Get in touch/i });
    expect(within(contactDialog).getByText(/Delivers straight to Gmail via Web3Forms/i)).toBeInTheDocument();
    expect(within(contactDialog).getByRole('button', { name: /Send Message/i })).toBeInTheDocument();
  }, 15000);
});
