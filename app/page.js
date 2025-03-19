import { Button } from "@/components/ui/button";
import { UserButton } from "@stackframe/stack";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1>Hello world</h1>
      <Button variant={"destructive"}>Hello I am test button</Button>
      <UserButton />
    </div>
  );
}
