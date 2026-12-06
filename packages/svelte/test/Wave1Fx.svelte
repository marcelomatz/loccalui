<script lang="ts">
  import { Alert, Avatar, AvatarFallback, AvatarImage, Badge, Card, CardHeader, Checkbox, Input, Progress, Separator, Spinner, Switch, Toggle } from "../src/index.ts"
  let { seen = [] as boolean[], text = $bindable("a") }: { seen?: boolean[]; text?: string } = $props()
</script>

<Card><CardHeader>x</CardHeader></Card>
<Badge variant="outline">n</Badge>
<Progress value={30} />
<Separator />
<Spinner locale="en-US" />
<Alert variant="destructive">a</Alert>
<Input bind:value={text} invalid />
<Switch onCheckedChange={(c) => seen.push(c)} />
<Checkbox checked="indeterminate" />
<Checkbox disabled />
<Toggle>B</Toggle>
<Avatar><AvatarImage src="x.png" alt="A" /><AvatarFallback>AN</AvatarFallback></Avatar>
