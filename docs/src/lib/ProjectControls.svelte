<script>
  import Avatar from "./Avatar.svelte";
  import Picker from "./Picker.svelte";
  import { members } from "./data.js";
  const tasks = [
    "Review navigation icons",
    "Check color contrast",
    "Polish focus states",
    "Publish release notes",
  ];
  const counts = [3, 5, 2, 7, 8, 4, 5, 6, 3, 9, 10, 6, 7, 11];
  let checked = $state([true, true, false, false]),
    active = $state(13),
    alerts = $state(true),
    priority = $state(2),
    assignee = $state(0);
  let count = $derived(checked.filter(Boolean).length);
</script>

<section class="rule" id="components">
  <h2>Project controls</h2>
  <div class="lab">
    <div class="labBox">
      <div class="labLine">
        <b>Priority</b><Picker
          id="priority"
          kind="priority"
          label="Priority"
          items={["Urgent", "High", "Medium", "Low"]}
          bind:value={priority}
        />
      </div>
      <div class="labLine">
        <b>Notifications</b><button
          role="switch"
          id="alerts"
          aria-label="Notifications"
          aria-checked={alerts}
          onclick={() => (alerts = !alerts)}
        ></button>
      </div>
      <div class="labLine">
        <b>Assignee</b><Picker
          id="assignee"
          kind="member"
          label="Assignee"
          items={members.map((m) => m[1].split(" ")[0])}
          bind:value={assignee}
        />
      </div>
    </div>
    <div class="labBox">
      <div class="labLine">
        <b>Release checklist</b><span id="tasks">{count} / {tasks.length}</span>
      </div>
      <div class="track">
        <div style:width={(count * 100) / tasks.length + "%"}></div>
      </div>
      {#each tasks as task, i}<label>
          <input type="checkbox" bind:checked={checked[i]} />{task}
        </label>{/each}
    </div>
    <div class="labBox">
      <div class="labLine">
        <b>Members</b><span>{members.length} active</span>
      </div>
      <div id="people">
        {#each members as m, i}<div>
            <Avatar {i} />{m[1]}<span>{m[2]}</span>
          </div>{/each}
      </div>
    </div>
    <div class="labBox">
      <div class="labLine">
        <b>Activity</b><span id="period">Last 14 days</span>
      </div>
      <div class="bars">
        {#each counts as n, i}<button
            class={{ active: i === active }}
            style:height={n * 8 + "px"}
            aria-label={"Day " + (i + 1) + ", " + n + " issues"}
            onmouseenter={() => (active = i)}
            onfocus={() => (active = i)}
            onclick={() => (active = i)}
          ></button>{/each}
      </div>
      <div id="activity" aria-live="polite">
        Day {active + 1} · {counts[active]} issues
      </div>
    </div>
  </div>
</section>
