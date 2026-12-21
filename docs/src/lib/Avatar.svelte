<script>
  import { members } from "./data.js";
  let { i } = $props();
</script>

<span class="avatar" style:--bg={members[i][3]}>{members[i][0]}</span>
