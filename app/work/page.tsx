import { redirect } from "next/navigation";

// There's no standalone Work page: send /work to the work section on the landing page
export default function WorkPage() {
  redirect("/#work");
}
