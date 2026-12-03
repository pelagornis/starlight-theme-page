import { useState } from "react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  ToolbarGroup,
  ToolbarToggleButton,
  WebIcon,
} from "@pelagornis/page/components";

function Icon({ name }: { name: string }) {
  return <WebIcon name={name} size={20} color="currentColor" aria-hidden />;
}

export default function ToolbarDemo() {
  const [align, setAlign] = useState("left");
  return (
    <Toolbar label="Text formatting" attached>
      <ToolbarGroup aria-label="Text style">
        <ToolbarToggleButton aria-label="Highlight" title="Highlight" defaultPressed>
          <Icon name="highlight" />
        </ToolbarToggleButton>
        <ToolbarToggleButton aria-label="Link" title="Link">
          <Icon name="link" />
        </ToolbarToggleButton>
        <ToolbarToggleButton aria-label="Code" title="Code">
          <Icon name="code" />
        </ToolbarToggleButton>
      </ToolbarGroup>
      <ToolbarDivider />
      <ToolbarGroup aria-label="Alignment">
        {(["left", "center", "right"] as const).map((value) => (
          <ToolbarToggleButton
            key={value}
            aria-label={`Align ${value}`}
            title={`Align ${value}`}
            pressed={align === value}
            onPressedChange={() => setAlign(value)}
          >
            <Icon name={`text-align-${value}`} />
          </ToolbarToggleButton>
        ))}
      </ToolbarGroup>
      <ToolbarDivider />
      <ToolbarGroup aria-label="Clipboard">
        <ToolbarButton aria-label="Copy" title="Copy">
          <Icon name="copy" />
        </ToolbarButton>
        <ToolbarButton aria-label="Cut" title="Cut">
          <Icon name="cut" />
        </ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  );
}
