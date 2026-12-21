import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Button, Toggle, ToggleGroup } from '@base-ui/react';
import { Activity01Icon, PlayIcon, Tick02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight, ArrowUpRight, BellRing, CircleCheck,
  CircleDashed, Columns3, Command, Gauge, GitPullRequest, History, ListFilter,
  ListTodo, MessageSquareText, Paperclip, RadioTower, RefreshCw, Route, ShieldCheck,
  Timer, Waypoints,
} from 'lucide-react';
import { SwitchLine } from './controls';

const lanes = [
  {
    title: 'Monitoring', tone: 'monitoring', Icon: RadioTower,
    issues: [
      { id: 'OPS-184', title: 'Gateway latency in EU West', team: 'Network', Icon: Gauge, note: '148 ms p95', selected: true },
      { id: 'OPS-182', title: 'Watch the retry queue', team: 'Workers', Icon: RefreshCw, note: '2 updates' },
      { id: 'OPS-176', title: 'Review alert thresholds', team: 'Observability', Icon: BellRing },
    ],
  },
  {
    title: 'In progress', tone: 'progress', Icon: CircleDashed,
    issues: [
      { id: 'OPS-179', title: 'Roll out the routing patch', team: 'Edge', Icon: Route, progress: 67 },
      { id: 'OPS-175', title: 'Validate the new health checks', team: 'Platform', Icon: ListTodo, note: '3 of 5 checks' },
    ],
  },
  {
    title: 'Resolved', tone: 'resolved', Icon: CircleCheck,
    issues: [
      { id: 'OPS-171', title: 'Restore regional failover', team: 'Network', Icon: Waypoints, note: 'Verified' },
      { id: 'OPS-168', title: 'Revert the gateway deploy', team: 'Releases', Icon: GitPullRequest, note: 'Merged' },
      { id: 'OPS-162', title: 'Reset the API rate limits', team: 'Platform', Icon: Timer },
    ],
  },
];

const incidentEvents = [
  { name: 'Mina Park', role: 'On call', time: '14:36', Icon: BellRing, text: 'Latency spiked in EU West after the gateway rollout.' },
  { name: 'Theo Reed', role: 'Infrastructure', time: '14:39', Icon: Route, text: 'I moved traffic to the healthy pool. Errors are dropping.' },
  { name: 'Mina Park', role: 'On call', time: '14:42', Icon: CircleCheck, text: 'p95 is back to 148 ms. I’m watching the region for another 30 minutes.' },
];

const checkHistory = [
  ['Gateway rollback', 'Complete', '14:42'],
  ['Synthetic traffic', 'Passing', '14:38'],
  ['Delivery workers', 'Passing', '14:36'],
];

function IssueCard({ issue: { id, title, team, Icon, note, selected, progress } }) {
  return (
    <div className="board-issue" data-selected={selected || undefined}>
      <div className="issue-meta"><span>{id}</span><Icon size={16} /></div>
      <strong className="issue-title">{title}</strong>
      {progress && (
        <div className="issue-progress">
          <span>2 of 3 regions</span>
          <span className="issue-meter"><i style={{ width: `${progress}%` }} /></span>
        </div>
      )}
      <div className="issue-footer">
        <span className="issue-team">{team}</span>
        {note && <span className="issue-note tabular-nums">{note}</span>}
      </div>
    </div>
  );
}

function OperationsBoard({ title }) {
  return (
    <div className="operations-board highlight-edge">
      <div className="board-toolbar">
        <span className="board-title"><Columns3 size={20} />{title}</span>
        <span className="board-toolbar-meta"><span /> Production</span>
      </div>
      <div className="board-body">
        <div className="board-view">
          <strong>Service issues</strong>
          <span><ListFilter size={16} /> All services</span>
        </div>
        <div className="board-lanes">
          {lanes.map(({ title, tone, Icon, issues }) => (
            <div className="board-lane" data-tone={tone} key={title}>
              <div className="lane-heading"><Icon size={18} /><strong>{title}</strong><span className="tabular-nums">{issues.length}</span></div>
              {issues.map((issue) => <IssueCard key={issue.id} issue={issue} />)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IncidentThread() {
  return (
    <div className="incident-thread highlight-edge">
      <div className="thread-header">
        <span className="incident-mark"><MessageSquareText size={20} /></span>
        <div><strong>Incident thread</strong><span>OPS-184 · Network</span></div>
        <History className="thread-history" size={18} />
      </div>
      <div className="thread-body">
        <div className="thread-subject">
          <strong>Gateway latency</strong>
          <span className="incident-state"><span /> Recovering</span>
        </div>
        <ol className="incident-events">
          {incidentEvents.map(({ name, role, time, Icon, text }) => (
            <li key={time}>
              <span className="event-mark"><Icon size={16} /></span>
              <div>
                <div className="event-byline"><strong>{name}</strong><span>{role}</span><time className="tabular-nums">{time}</time></div>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="thread-composer">
          <p>Add an incident update…</p>
          <div className="composer-toolbar">
            <Paperclip size={16} /><Command size={16} />
            <span className="composer-submit">Post update <ArrowRight size={16} /></span>
          </div>
        </div>
      </div>
    </div>
  );
}

function RadialFade({ onEffectChange }) {
  const [active, setActive] = useState(true);
  const [layout, setLayout] = useState('layered');

  useEffect(() => {
    onEffectChange({ active, layout });
  }, [active, layout, onEffectChange]);

  return (
    <div className="effect-example">
      <div className="effect-controls">
        <SwitchLine label="Radial fade" checked={active} onCheckedChange={setActive} />
        <ToggleGroup className="ui-segmented" aria-label="Fade example" value={[layout]} onValueChange={(values) => { if (values.length) setLayout(values[0]); }}>
          <Toggle className="ui-segment" value="layered">Layered</Toggle>
          <Toggle className="ui-segment" value="edge">Edge fade</Toggle>
        </ToggleGroup>
      </div>
      <div className="effect-stage fade-stage" data-layout={layout} aria-hidden="true">
        <div className="fade-artwork" data-active={active}><OperationsBoard title="Service monitor" /></div>
        {layout === 'layered' && <IncidentThread />}
      </div>
    </div>
  );
}

/**
 * @param {HTMLElement} stage
 * @param {HTMLElement} rig
 * @param {HTMLElement} badge
 */
function measurePerspectiveFrame(stage, rig, badge) {
  const { paddingLeft, paddingRight } = getComputedStyle(stage);
  /** @param {HTMLElement} element */
  const layoutBox = (element) => ({
    left: element.offsetLeft,
    top: element.offsetTop,
    width: element.offsetWidth,
    height: element.offsetHeight,
  });
  return {
    width: stage.clientWidth,
    height: stage.clientHeight,
    contentWidth: stage.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight),
    rig: layoutBox(rig),
    badge: layoutBox(badge),
  };
}

function Perspective({ onEffectChange }) {
  const [tilted, setTilted] = useState(true);
  const [fade, setFade] = useState(true);
  const [frame, setFrame] = useState(/** @type {ReturnType<typeof measurePerspectiveFrame> | null} */ (null));
  const stageRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const rigRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const badgeRef = useRef(/** @type {HTMLDivElement | null} */ (null));

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const rig = rigRef.current;
    const badge = badgeRef.current;
    if (!stage || !rig || !badge) return;

    const measure = () => setFrame(measurePerspectiveFrame(stage, rig, badge));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(rig);
    observer.observe(badge);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    onEffectChange({ tilted, fade, frame });
  }, [tilted, fade, frame, onEffectChange]);

  return (
    <div className="effect-example">
      <div className="effect-controls">
        <SwitchLine label="3D tilt" checked={tilted} onCheckedChange={setTilted} />
        <Toggle className="ui-button secondary" pressed={fade} onPressedChange={setFade}>Radial fade</Toggle>
      </div>
      <div ref={stageRef} className="effect-stage tilt-stage" data-fade={fade} aria-hidden="true">
        <div ref={rigRef} className="tilt-rig" data-active={tilted}>
          <OperationsBoard title="Operations overview" />
          <div ref={badgeRef} className="tilt-status highlight-edge">
            <span className="incident-mark"><ShieldCheck size={20} /></span>
            <div><strong>Failover verified</strong><span>All 3 regions responding</span></div>
            <ArrowUpRight size={18} />
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckLog() {
  return (
    <div className="check-log highlight-edge">
      <div className="check-log-heading"><HugeiconsIcon icon={Activity01Icon} size={16} /> Recent checks</div>
      {checkHistory.map(([label, status, time]) => (
        <div className="check-log-row" key={label}>
          <HugeiconsIcon icon={Tick02Icon} size={14} /><span>{label}</span><span className="check-log-status">{status}</span><span className="tabular-nums">{time}</span>
        </div>
      ))}
    </div>
  );
}

function SectionBlend({ onEffectChange }) {
  const [active, setActive] = useState(true);

  useEffect(() => {
    onEffectChange({ active });
  }, [active, onEffectChange]);

  return (
    <div className="effect-example">
      <div className="effect-controls"><SwitchLine label="Section blend" checked={active} onCheckedChange={setActive} /></div>
      <div className="effect-stage blend-stage" data-active={active} aria-hidden="true">
        <div className="blend-dashboard"><OperationsBoard title="Runtime health" /></div>
      </div>
    </div>
  );
}

function Entrance() {
  const [replay, setReplay] = useState(0);

  return (
    <div className="effect-example">
      <div className="effect-controls">
        <Button className="ui-button secondary entrance-replay" onClick={() => setReplay((count) => count + 1)}>
          <HugeiconsIcon icon={PlayIcon} size={16} /> Replay entrance
        </Button>
      </div>
      <div className="effect-stage entrance-stage" aria-hidden="true">
        <div className={replay ? 'effect-enter' : undefined} key={replay}><CheckLog /></div>
      </div>
    </div>
  );
}

export const effects = [
  { id: 'radial-fade', name: 'Radial fade', Demo: RadialFade, size: 'effect' },
  { id: '3d-tilt', name: '3D tilt', Demo: Perspective, size: 'effect' },
  { id: 'section-blend', name: 'Section blend', Demo: SectionBlend, size: 'effect' },
  { id: 'entrance-animation', name: 'Entrance animation', Demo: Entrance, size: 'effect' },
];
