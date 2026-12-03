import { Stack, Tag } from "@pelagornis/page/components";

export default function TagDemo() {
  return (
    <Stack direction="row" gap="sizeSmall" wrap>
      <Tag variant="default">Default</Tag>
      <Tag variant="outline">Outline</Tag>
      <Tag variant="filled">Filled</Tag>
      <Tag onRemove={() => {}}>Removable</Tag>
    </Stack>
  );
}
