import { Button, ButtonGroup, WebIcon } from "@pelagornis/page/components";

function Icon({ name }: { name: string }) {
  return <WebIcon name={name} size={20} color="currentColor" aria-hidden />;
}

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup aria-label="Canvas">
      <Button layout="icon" aria-label="Back" title="Back">
        <Icon name="chevron-left" />
      </Button>
      <Button layout="icon" aria-label="Zoom in" title="Zoom in">
        <Icon name="zoom-in" />
      </Button>
      <Button layout="icon" aria-label="Zoom out" title="Zoom out">
        <Icon name="zoom-out" />
      </Button>
      <Button layout="icon" aria-label="Copy" title="Copy">
        <Icon name="copy" />
      </Button>
      <Button layout="icon" aria-label="Cut" title="Cut">
        <Icon name="cut" />
      </Button>
    </ButtonGroup>
  );
}
