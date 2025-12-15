import { StackHandler } from "@stackframe/stack";
import { stackServerApp } from  "../../../stack/server";

export default function Handler() {
  return <StackHandler fullPage app = {stackServerApp}  />;
}
