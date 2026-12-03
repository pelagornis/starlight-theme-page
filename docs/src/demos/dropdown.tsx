import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownDivider,
  DropdownTrigger,
} from "@pelagornis/page/components";

export default function DropdownDemo() {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button variant="outline">Options</Button>
      </DropdownTrigger>
      <DropdownContent align="start">
        <DropdownItem selected>Edit</DropdownItem>
        <DropdownItem>Duplicate</DropdownItem>
        <DropdownDivider />
        <DropdownItem disabled>Delete</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
