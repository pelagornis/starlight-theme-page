import { Result, ResultButton } from "@pelagornis/page/components";

export default function ResultDemo() {
  return (
    <Result
      variant="error"
      title="Try again"
      description="We couldn't load this screen. Please check your connection and try again."
      actions={<ResultButton>Try again</ResultButton>}
    />
  );
}
