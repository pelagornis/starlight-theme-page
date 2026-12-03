import { Kbd, Stack, Text } from "@pelagornis/page/components";

export default function KbdDemo() {
  return (
    <Stack direction="row" gap="sizeXSmall" align="center">
      <Text variant="bodySm" className="text-refineui-alias-foreground-secondary">
        Open search
      </Text>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </Stack>
  );
}
