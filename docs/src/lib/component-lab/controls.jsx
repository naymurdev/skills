import { useState } from 'react';
import {
  Autocomplete, Button, Checkbox, CheckboxGroup, Combobox, Field, Fieldset,
  Form, Input, NumberField, OTPField, Radio, RadioGroup, Select, Slider,
  Switch, Toast, Toggle, ToggleGroup, Toolbar,
} from '@base-ui/react';
import {
  AlignCenter, AlignLeft, AlignRight, ArrowUpRight, Bell, Bold, Check,
  ChevronDown, CircleDot, Eye, EyeOff, Italic, LogIn, Minus, Plus, RefreshCw, Search, Underline,
} from 'lucide-react';
import { LabPortal } from './portal.jsx';

export function IconButton({ children, label, className = '', ...props }) {
  return <Button className={`ui-button ui-icon ${className}`} aria-label={label} {...props}>{children}</Button>;
}

export function SwitchLine({ label, ...props }) {
  return (
    <label className="switch-line">
      <Switch.Root className="ui-switch" aria-label={label} {...props}>
        <Switch.Thumb className="ui-switch-thumb" />
      </Switch.Root>
      <span className="switch-label">{label}</span>
    </label>
  );
}

function Buttons() {
  const toasts = Toast.useToastManager();
  const [working, setWorking] = useState(false);

  async function sync() {
    setWorking(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setWorking(false);
    toasts.add({ title: 'Sync complete', type: 'success' });
  }

  return (
    <div className="button-samples">
      <Button className="ui-button primary" onClick={() => toasts.add({ title: 'Project created', type: 'success' })}>New project <Plus size={15} /></Button>
      <Button className="ui-button secondary" onClick={() => toasts.add({ title: 'Preview opened' })}>Preview <ArrowUpRight size={14} /></Button>
      <Button className="ui-button ghost" onClick={() => toasts.add({ title: 'Changes cleared' })}>Clear</Button>
      <Button className="ui-button" disabled>Unavailable</Button>
      <Button className="ui-button" disabled={working} aria-busy={working} onClick={sync}><RefreshCw className={working ? 'spin' : ''} size={14} />{working ? 'Syncing…' : 'Sync'}</Button>
      <div className="marketing-buttons" data-skin="marketing">
        <Button className="ui-button primary" onClick={() => toasts.add({ title: 'Welcome to Northstar' })}>Get started</Button>
        <Button className="ui-button secondary" onClick={() => toasts.add({ title: 'Preview opened' })}>View demo <ArrowUpRight size={14} /></Button>
      </div>
    </div>
  );
}

function Alignment() {
  return (
    <ToggleGroup className="ui-segmented" aria-label="Text alignment" defaultValue={['left']}>
      {[
        { alignment: 'left', Icon: AlignLeft },
        { alignment: 'center', Icon: AlignCenter },
        { alignment: 'right', Icon: AlignRight },
      ].map(({ alignment, Icon }) => (
        <Toggle key={alignment} value={alignment} aria-label={`Align ${alignment}`} className="ui-segment"><Icon size={17} /></Toggle>
      ))}
    </ToggleGroup>
  );
}

function FormattingToolbar() {
  const toasts = Toast.useToastManager();
  return (
    <Toolbar.Root className="ui-segmented" aria-label="Text formatting">
      <Toolbar.Group aria-label="Text styles" className="ui-row">
        {[
          { name: 'Bold', Icon: Bold },
          { name: 'Italic', Icon: Italic },
          { name: 'Underline', Icon: Underline },
        ].map(({ name, Icon }) => (
          <Toolbar.Button key={name} render={<Toggle />} value={name} className="ui-segment" aria-label={name}><Icon size={16} /></Toolbar.Button>
        ))}
      </Toolbar.Group>
      <Toolbar.Separator className="ui-separator vertical" />
      <Toolbar.Button className="ui-segment" aria-label="Insert note" onClick={() => toasts.add({ title: 'Note inserted' })}><Plus size={16} /></Toolbar.Button>
    </Toolbar.Root>
  );
}

function CheckOption({ children, ...props }) {
  return (
    <label className="ui-choice">
      <Checkbox.Root className="ui-checkbox" {...props}><Checkbox.Indicator className="ui-check-icon"><Check size={12} strokeWidth={3} /></Checkbox.Indicator></Checkbox.Root>
      {children}
    </label>
  );
}

function WorkspacePreferences() {
  return (
    <div className="block-content">
      <h2>Preferences</h2>
      <Fieldset.Root className="ui-fieldset">
        <Fieldset.Legend>Notification channels</Fieldset.Legend>
        <CheckboxGroup className="ui-row" defaultValue={['email']}>
          <CheckOption value="email">Email</CheckOption>
          <CheckOption value="in-app">In-app</CheckOption>
        </CheckboxGroup>
      </Fieldset.Root>
      <SwitchLine label="Include completed issues" defaultChecked />
      <RadioGroup className="ui-row" defaultValue="list" aria-label="View mode">
        {['List', 'Board'].map((mode) => (
          <label className="ui-choice" key={mode}>
            <Radio.Root value={mode.toLowerCase()} className="ui-radio">
              <Radio.Indicator className="ui-radio-indicator" />
            </Radio.Root>
            {mode}
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  return (
    <Form className="block-content sign-in" validationMode="onSubmit" onFormSubmit={() => setSignedIn(true)} onChange={() => setSignedIn(false)}>
      <span className="sign-in-mark"><LogIn size={20} aria-hidden="true" /></span>
      <h2>Sign in</h2>
      <Field.Root name="email" className="ui-stack">
        <Field.Label>Email</Field.Label>
        <Input className="ui-input" type="email" placeholder="you@example.com" autoComplete="email" required />
        <Field.Error className="field-error" match="valueMissing">Enter your email address.</Field.Error>
        <Field.Error className="field-error" match="typeMismatch">Enter a valid email address.</Field.Error>
      </Field.Root>
      <Field.Root name="password" className="ui-stack">
        <Field.Label>Password</Field.Label>
        <div className="ui-input-wrap">
          <Input className="ui-input has-end-icon" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required />
          <Button type="button" className="input-icon" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </Button>
        </div>
        <Field.Error className="field-error" match="valueMissing">Enter your password.</Field.Error>
      </Field.Root>
      <CheckOption name="remember">Remember me</CheckOption>
      <Button className="ui-button primary block-action" type="submit">Sign in <LogIn size={15} /></Button>
      {signedIn && <p className="field-success" role="status">Demo sign-in complete.</p>}
    </Form>
  );
}

const priorities = [
  { value: 'urgent', label: 'Urgent' },
  { value: 'normal', label: 'Normal' },
  { value: 'low', label: 'Low' },
];
const projectNames = ['Northstar', 'Atlas', 'Orbit', 'Relay', 'Signal'];
const tags = ['Accessibility', 'Design system', 'Frontend', 'Infrastructure', 'Performance'];

function SelectPriority({ id }) {
  return (
    <Select.Root items={priorities} defaultValue="normal" modal={false}>
      <Select.Trigger id={id} className="ui-input ui-select"><CircleDot size={15} /><Select.Value /><Select.Icon><ChevronDown size={14} /></Select.Icon></Select.Trigger>
      <LabPortal component={Select.Portal}><Select.Positioner className="ui-positioner" sideOffset={6} alignItemWithTrigger={false}>
        <Select.Popup className="ui-popup">
          {priorities.map(({ value, label }) => (
            <Select.Item value={value} key={value} className="ui-option"><Select.ItemText>{label}</Select.ItemText><Select.ItemIndicator className="ui-option-check"><Check size={14} /></Select.ItemIndicator></Select.Item>
          ))}
        </Select.Popup>
      </Select.Positioner></LabPortal>
    </Select.Root>
  );
}

function Combo({ id }) {
  return (
    <Combobox.Root items={projectNames}>
      <div className="ui-input-wrap">
        <Combobox.Input id={id} className="ui-input has-end-icon" placeholder="Choose a project" />
        <Combobox.Trigger className="input-icon" aria-label="Show projects"><ChevronDown size={15} /></Combobox.Trigger>
      </div>
      <LabPortal component={Combobox.Portal}><Combobox.Positioner className="ui-positioner" sideOffset={6}>
        <Combobox.Popup className="ui-popup">
          <Combobox.Empty className="ui-empty">No matching projects</Combobox.Empty>
          <Combobox.List>{(name) => <Combobox.Item key={name} value={name} className="ui-option">{name}<Combobox.ItemIndicator className="ui-option-check"><Check size={14} /></Combobox.ItemIndicator></Combobox.Item>}</Combobox.List>
        </Combobox.Popup>
      </Combobox.Positioner></LabPortal>
    </Combobox.Root>
  );
}

function AutocompleteDemo({ id }) {
  return (
    <Autocomplete.Root items={tags}>
      <div className="ui-input-wrap"><Search className="input-start-icon" size={15} /><Autocomplete.Input id={id} className="ui-input has-start-icon" placeholder="Try “design”" /></div>
      <LabPortal component={Autocomplete.Portal}><Autocomplete.Positioner className="ui-positioner" sideOffset={6}>
        <Autocomplete.Popup className="ui-popup">
          <Autocomplete.Empty className="ui-empty">Use any tag you like.</Autocomplete.Empty>
          <Autocomplete.List>{(tag) => <Autocomplete.Item className="ui-option" key={tag} value={tag}>{tag}</Autocomplete.Item>}</Autocomplete.List>
        </Autocomplete.Popup>
      </Autocomplete.Positioner></LabPortal>
    </Autocomplete.Root>
  );
}

function SliderDemo() {
  const [value, setValue] = useState(62);
  /** @type {import('react').CSSProperties & { '--slider-fraction': number }} */
  const style = { '--slider-fraction': value / 100 };
  return (
    <Slider.Root
      className="grid-slider"
      value={value}
      onValueChange={setValue}
      thumbAlignment="edge-client-only"
      style={style}
    >
      <span id="alert-threshold">Alert threshold</span>
      <output className="slider-value" aria-hidden="true">: {value}%</output>
      <Slider.Control className="slider-input">
        <Slider.Track className="slider-track">
          <Slider.Indicator className="slider-fill" style={{ width: 'var(--slider-fill-width)' }} />
          <Slider.Thumb className="slider-thumb" aria-labelledby="alert-threshold" aria-valuetext={`${value}%`} />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}

function NumberDemo() {
  return (
    <NumberField.Root className="ui-stack" defaultValue={4} min={0} max={20}>
      <label htmlFor="max-retries">Maximum retries</label>
      <NumberField.Group className="ui-number">
        <NumberField.Decrement className="ui-segment" aria-label="Decrease retries"><Minus size={15} /></NumberField.Decrement>
        <NumberField.Input id="max-retries" className="ui-number-input tabular-nums" />
        <NumberField.Increment className="ui-segment" aria-label="Increase retries"><Plus size={15} /></NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}

export const actions = [
  { name: 'Button', Demo: Buttons, size: 'buttons' },
  { name: 'Toggle', Demo: () => <Toggle className="ui-button"><Bell size={15} /> Subscribe</Toggle> },
  { name: 'Toggle Group', Demo: Alignment },
  { name: 'Toolbar', Demo: FormattingToolbar },
];

function ProjectFilters() {
  return (
    <div className="block-content">
      <h2>Project filters</h2>
      <div className="block-fields">
        <div className="ui-stack"><label htmlFor="filter-project">Project</label><Combo id="filter-project" /></div>
        <div className="ui-stack"><label htmlFor="filter-priority">Priority</label><SelectPriority id="filter-priority" /></div>
        <div className="ui-stack"><label htmlFor="filter-tag">Tag</label><AutocompleteDemo id="filter-tag" /></div>
      </div>
    </div>
  );
}

function DeliverySettings() {
  return <div className="block-content"><h2>Delivery settings</h2><NumberDemo /><SliderDemo /></div>;
}

function VerifyCode() {
  const [code, setCode] = useState('');
  const [verified, setVerified] = useState(false);
  return (
    <form className="block-content" onSubmit={(event) => { event.preventDefault(); if (code.length === 4) setVerified(true); }}>
      <h2 id="verify-code-label">Verification code</h2>
      <OTPField.Root className="otp-group" aria-labelledby="verify-code-label" length={4} value={code} onValueChange={(value) => { setCode(value); setVerified(false); }}>
        {Array.from({ length: 4 }, (_, index) => <OTPField.Input className="ui-input otp-slot tabular-nums" key={index} aria-label={`Digit ${index + 1}`} />)}
      </OTPField.Root>
      <div className="ui-row"><Button className="ui-button secondary" type="submit" disabled={code.length !== 4}>Verify <Check size={15} /></Button>
        {verified && <span className="field-success" role="status">Code accepted.</span>}
      </div>
    </form>
  );
}

export const blocks = [
  { name: 'Sign in', Demo: SignIn, size: 'login' },
  { name: 'Preferences', Demo: WorkspacePreferences, size: 'block' },
  { name: 'Verification code', Demo: VerifyCode, size: 'block' },
  { name: 'Project filters', Demo: ProjectFilters, size: 'half' },
  { name: 'Delivery settings', Demo: DeliverySettings, size: 'half' },
];
