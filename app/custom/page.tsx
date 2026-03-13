import { ThemeSwitcher } from "@/components/custom/theme-switcher";
import { CustomEditor } from "@/components/tiptap-templates/simple/custom";

export default function CustomPage() {
  return (
    <div className="p-20">
      <ThemeSwitcher />
      <CustomEditor />
    </div>
  );
}
