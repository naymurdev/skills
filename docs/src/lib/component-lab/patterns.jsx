import { useState } from 'react';
import {
  Accordion, AlertDialog, Avatar, Button, Collapsible, ContextMenu, Dialog,
  Drawer, Menu, Menubar, Meter, NavigationMenu, Popover, PreviewCard, Progress,
  ScrollArea, Separator, Tabs, Toast, Tooltip,
} from '@base-ui/react';
import {
  ArrowUpRight, Check, ChevronDown, ChevronRight, CircleHelp, Copy, Ellipsis,
  FolderOpen, Pencil, PanelRight, Plus, X,
} from 'lucide-react';
import { IconButton } from './controls';
import { LabPortal } from './portal.jsx';

function MenuItems({ kit: Kit, items }) {
  const toasts = Toast.useToastManager();
  return items.map(([name, Icon, key]) => (
    <Kit.Item className="ui-option" key={name} onClick={() => toasts.add({ title: name, timeout: 1800 })}>
      {Icon && <Icon size={15} />}<span>{name}</span>{key && <kbd>{key}</kbd>}
    </Kit.Item>
  ));
}

/** @param {{ kit?: typeof Menu | typeof ContextMenu, children: import('react').ReactNode }} props */
function MenuPopup({ kit: Kit = Menu, children }) {
  return (
    <LabPortal component={Kit.Portal}><Kit.Positioner className="ui-positioner" sideOffset={6}>
      <Kit.Popup className="ui-popup menu-popup">{children}</Kit.Popup>
    </Kit.Positioner></LabPortal>
  );
}

function ProjectMenu() {
  return (
    <Menu.Root>
      <Menu.Trigger className="ui-button secondary">Project actions <ChevronDown size={14} /></Menu.Trigger>
      <MenuPopup><MenuItems kit={Menu} items={[[ 'Rename project', Pencil ], [ 'Duplicate project', Copy ], [ 'Open project', FolderOpen ]]} /></MenuPopup>
    </Menu.Root>
  );
}

function ProjectContextMenu() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger className="context-zone" tabIndex={0}><FolderOpen size={16} /> Northstar project <Ellipsis size={15} /></ContextMenu.Trigger>
      <MenuPopup kit={ContextMenu}><MenuItems kit={ContextMenu} items={[[ 'Open project', FolderOpen ], [ 'Copy project link', Copy ]]} /></MenuPopup>
    </ContextMenu.Root>
  );
}

function AppMenubar() {
  return (
    <Menubar className="ui-segmented" aria-label="Workspace menu bar">
      {[
        { name: 'File', items: [['New item', Plus], ['Open workspace', FolderOpen]] },
        { name: 'Edit', items: [['Rename item', Pencil], ['Duplicate item', Copy]] },
      ].map(({ name, items }) => (
        <Menu.Root key={name}>
          <Menu.Trigger className="ui-segment">{name}</Menu.Trigger>
          <MenuPopup><MenuItems kit={Menu} items={items} /></MenuPopup>
        </Menu.Root>
      ))}
    </Menubar>
  );
}

function SiteNavigation() {
  const toasts = Toast.useToastManager();
  const destinations = { Product: ['Projects', 'Roadmap'], Resources: ['Documentation', 'Help center'] };
  return (
    <NavigationMenu.Root aria-label="Example site navigation">
      <NavigationMenu.List className="ui-nav-list">
        {Object.entries(destinations).map(([label, links]) => (
          <NavigationMenu.Item key={label}>
            <NavigationMenu.Trigger className="ui-button ghost">{label}<NavigationMenu.Icon><ChevronDown size={13} /></NavigationMenu.Icon></NavigationMenu.Trigger>
            <NavigationMenu.Content className="nav-content">
              {links.map((link) => <NavigationMenu.Link key={link} className="ui-option" href="#navigation-menu" onClick={(event) => { event.preventDefault(); toasts.add({ title: link, timeout: 1800 }); }}>{link}<ArrowUpRight size={14} /></NavigationMenu.Link>)}
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
      <LabPortal component={NavigationMenu.Portal}>
        <NavigationMenu.Positioner className="ui-positioner" sideOffset={8} align="start">
          <NavigationMenu.Popup className="ui-popup menu-popup"><NavigationMenu.Viewport /></NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </LabPortal>
    </NavigationMenu.Root>
  );
}

function ViewTabs() {
  return (
    <Tabs.Root defaultValue="overview" className="ui-stack tabs-demo">
      <Tabs.List className="ui-tab-list" aria-label="Project views">
        <Tabs.Tab value="overview" className="ui-tab">Overview</Tabs.Tab>
        <Tabs.Tab value="activity" className="ui-tab">Activity</Tabs.Tab>
        <Tabs.Indicator className="ui-tab-indicator" />
      </Tabs.List>
      <Tabs.Panel value="overview" className="quiet">3 features in progress</Tabs.Panel>
      <Tabs.Panel value="activity" className="quiet">Design review completed</Tabs.Panel>
    </Tabs.Root>
  );
}

function TaskDialog() {
  const toasts = Toast.useToastManager();
  const [title, setTitle] = useState('');
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="ui-button secondary"><Plus size={15} /> Create task</Dialog.Trigger>
      <LabPortal component={Dialog.Portal}><Dialog.Backdrop className="ui-backdrop" /><Dialog.Popup className="ui-modal">
        <Dialog.Title className="overlay-title">Create task</Dialog.Title>
        <Dialog.Description className="quiet">Add an issue to the Northstar project.</Dialog.Description>
        <form className="ui-stack modal-form" onSubmit={(event) => { event.preventDefault(); if (!title.trim()) return; toasts.add({ title: 'Task created', description: title.trim(), type: 'success' }); setTitle(''); setOpen(false); }}>
          <label htmlFor="new-task-title">Title</label>
          <input className="ui-input" id="new-task-title" value={title} onChange={(event) => setTitle(event.target.value)} autoFocus required />
          <div className="modal-actions"><Dialog.Close className="ui-button">Cancel</Dialog.Close><Button className="ui-button primary" type="submit" disabled={!title.trim()}>Create task</Button></div>
        </form>
      </Dialog.Popup></LabPortal>
    </Dialog.Root>
  );
}

function ConfirmDialog() {
  const toasts = Toast.useToastManager();
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger className="ui-button secondary">Archive project</AlertDialog.Trigger>
      <LabPortal component={AlertDialog.Portal}><AlertDialog.Backdrop className="ui-backdrop" /><AlertDialog.Popup className="ui-modal">
        <AlertDialog.Title className="overlay-title">Archive Northstar?</AlertDialog.Title>
        <AlertDialog.Description className="quiet">The project will move to your archived list. You can restore it there.</AlertDialog.Description>
        <div className="modal-actions"><AlertDialog.Close className="ui-button">Cancel</AlertDialog.Close><AlertDialog.Close className="ui-button danger" onClick={() => toasts.add({ title: 'Project archived' })}>Archive</AlertDialog.Close></div>
      </AlertDialog.Popup></LabPortal>
    </AlertDialog.Root>
  );
}

function ProjectDrawer() {
  return (
    <Drawer.Root swipeDirection="right">
      <Drawer.Trigger className="ui-button secondary"><PanelRight size={15} /> Project details</Drawer.Trigger>
      <LabPortal component={Drawer.Portal}><Drawer.Backdrop className="ui-backdrop" /><Drawer.Viewport className="drawer-viewport"><Drawer.Popup className="drawer-panel">
        <div className="ui-spread"><Drawer.Title className="overlay-title">Northstar</Drawer.Title><Drawer.Close render={<IconButton label="Close details" className="ghost"><X size={17} /></IconButton>} /></div>
        <Drawer.Description className="quiet">Project details</Drawer.Description>
        <dl className="detail-list"><div><dt>Status</dt><dd>In progress</dd></div><div><dt>Lead</dt><dd>Maya Chen</dd></div><div><dt>Milestone</dt><dd>Motion review</dd></div></dl>
      </Drawer.Popup></Drawer.Viewport></LabPortal>
    </Drawer.Root>
  );
}

function ProjectPopover() {
  return (
    <Popover.Root>
      <Popover.Trigger className="ui-button secondary">View shortcut <ChevronDown size={14} /></Popover.Trigger>
      <LabPortal component={Popover.Portal}><Popover.Positioner className="ui-positioner" sideOffset={6}>
        <Popover.Popup className="ui-popup content-popup">
          <div className="ui-spread"><Popover.Title>Close the popup</Popover.Title><Popover.Close render={<IconButton label="Close shortcut" className="ghost"><X size={15} /></IconButton>} /></div>
          <Popover.Description className="quiet">Press <kbd>Esc</kbd> to close.</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner></LabPortal>
    </Popover.Root>
  );
}

function HoverCard() {
  const toasts = Toast.useToastManager();
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger className="ui-link" href="#avatar" onClick={(event) => { event.preventDefault(); toasts.add({ title: 'Maya Chen', description: 'Product designer' }); }}>Maya Chen <ArrowUpRight size={14} /></PreviewCard.Trigger>
      <LabPortal component={PreviewCard.Portal}><PreviewCard.Positioner className="ui-positioner" sideOffset={7}>
        <PreviewCard.Popup className="ui-popup content-popup"><div className="ui-row"><PersonAvatar initials="MC" color="violet" /><div><strong>Maya Chen</strong><div className="quiet">Product designer</div></div></div></PreviewCard.Popup>
      </PreviewCard.Positioner></LabPortal>
    </PreviewCard.Root>
  );
}

function ToastTrigger() {
  const toasts = Toast.useToastManager();
  return <Button className="ui-button secondary" onClick={() => toasts.add({ title: 'Changes saved', description: 'Your project is up to date.', type: 'success' })}>Show toast</Button>;
}

export function ToastStack() {
  const { toasts } = Toast.useToastManager();
  return (
    <LabPortal component={Toast.Portal}><Toast.Viewport className="toast-viewport">
      {toasts.map((toast) => (
        <Toast.Root toast={toast} key={toast.id} className="ui-toast">
          <Toast.Content className="toast-content">
            {toast.type === 'success' && <span className="toast-check"><Check size={15} /></span>}
            <div className="toast-copy"><Toast.Title /><Toast.Description /></div>
            <Toast.Close render={<IconButton label="Dismiss notification" className="ghost"><X size={16} /></IconButton>} />
          </Toast.Content>
        </Toast.Root>
      ))}
    </Toast.Viewport></LabPortal>
  );
}

function PersonAvatar({ initials, color }) {
  return <Avatar.Root className={`ui-avatar ${color}`}><Avatar.Fallback>{initials}</Avatar.Fallback></Avatar.Root>;
}

function DemoProgress() {
  const [value, setValue] = useState(64);
  return (
    <div className="ui-stack">
      <Progress.Root className="ui-stack" value={value}>
        <div className="ui-spread"><Progress.Label>Upload</Progress.Label><Progress.Value className="tabular-nums" /></div>
        <Progress.Track className="ui-track"><Progress.Indicator className="ui-track-fill accent-fill" /></Progress.Track>
      </Progress.Root>
      <Button className="ui-button" onClick={() => setValue(value === 100 ? 0 : Math.min(value + 12, 100))}>{value === 100 ? 'Restart' : 'Advance'}</Button>
    </div>
  );
}

function DemoAccordion() {
  return (
    <Accordion.Root className="ui-disclosure" defaultValue={['details']}>
      {[['details', 'Project details', 'Northstar is in design review.'], ['access', 'Project access', 'Three teammates have edit access.']].map(([id, name, text]) => (
        <Accordion.Item value={id} key={id}>
          <Accordion.Header><Accordion.Trigger className="disclosure-trigger">{name}<ChevronDown size={14} /></Accordion.Trigger></Accordion.Header>
          <Accordion.Panel className="accordion-panel"><div className="disclosure-content quiet">{text}</div></Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

const activity = ['Edited project summary', 'Added two issues', 'Updated priority', 'Moved to in progress', 'Requested design review', 'Changed the milestone'];

export const navigation = [
  { name: 'Tabs', Demo: ViewTabs },
  { name: 'Menu', Demo: ProjectMenu },
  { name: 'Menubar', Demo: AppMenubar },
  { name: 'Navigation Menu', Demo: SiteNavigation },
  { name: 'Context Menu', Demo: ProjectContextMenu },
];

export const overlays = [
  { name: 'Dialog', Demo: TaskDialog },
  { name: 'Alert Dialog', Demo: ConfirmDialog },
  { name: 'Drawer', Demo: ProjectDrawer },
  { name: 'Popover', Demo: ProjectPopover },
  { name: 'Tooltip', Demo: () => (
    <Tooltip.Root><Tooltip.Trigger render={<IconButton label="Keyboard help"><CircleHelp size={17} /></IconButton>} />
      <LabPortal component={Tooltip.Portal}><Tooltip.Positioner className="ui-positioner" sideOffset={7}><Tooltip.Popup className="ui-popup ui-tooltip">Press Tab to move focus</Tooltip.Popup></Tooltip.Positioner></LabPortal>
    </Tooltip.Root>
  ) },
  { name: 'Preview Card', Demo: HoverCard },
  { name: 'Toast', Demo: ToastTrigger },
];

export const display = [
  { name: 'Avatar', Demo: () => (
    <div className="avatar-stack" aria-label="Maya Chen, Noah White, and Sam Lee"><PersonAvatar initials="MC" color="violet" /><PersonAvatar initials="NW" color="blue" /><PersonAvatar initials="SL" color="teal" /></div>
  ) },
  { name: 'Progress', Demo: DemoProgress },
  { name: 'Meter', Demo: () => (
    <Meter.Root className="ui-stack" value={73}><div className="ui-spread"><Meter.Label>Storage used</Meter.Label><Meter.Value className="tabular-nums" /></div><Meter.Track className="ui-track"><Meter.Indicator className="ui-track-fill" /></Meter.Track></Meter.Root>
  ) },
  { name: 'Accordion', Demo: DemoAccordion },
  { name: 'Collapsible', Demo: () => (
    <Collapsible.Root className="ui-disclosure"><Collapsible.Trigger className="disclosure-trigger">Build details <ChevronRight size={14} /></Collapsible.Trigger><Collapsible.Panel className="collapsible-panel"><div className="disclosure-content quiet">Build completed in 42 seconds.</div></Collapsible.Panel></Collapsible.Root>
  ) },
  { name: 'Scroll Area', size: 'half', Demo: () => (
    <ScrollArea.Root className="ui-scroll"><ScrollArea.Viewport className="ui-scroll-viewport" aria-label="Recent activity" tabIndex={0}><div className="ui-scroll-content">{activity.map((item) => <div key={item}>{item}</div>)}</div></ScrollArea.Viewport><ScrollArea.Scrollbar className="ui-scrollbar"><ScrollArea.Thumb className="ui-scroll-thumb" /></ScrollArea.Scrollbar></ScrollArea.Root>
  ) },
  { name: 'Separator', size: 'half', Demo: () => (
    <div className="ui-stack separator-sample"><span>Workspace</span><Separator className="ui-separator" /><span className="quiet">Preferences</span></div>
  ) },
];
