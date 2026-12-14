"use client";

import { useState } from "react";
import { PluginDialog } from "@/components/plugin-ui/dialog";
import { formCopy } from "@/components/plugin-ui/form-copy";
import type { PluginProps } from "@/extension";
import ContactForm from "./form";
import type { ContactFormOptions } from "./options.generated";

export default function ContactDialog({
  options,
  context,
  title,
  onClose,
}: PluginProps<ContactFormOptions> & { title: string; onClose: () => void }) {
  const [dirty, setDirty] = useState(false);
  return (
    <PluginDialog
      plugin="contact-form"
      title={title}
      intro={options.intro && <p>{options.intro}</p>}
      closeLabel={formCopy(context.locale).close}
      onClose={onClose}
      guard={dirty}
    >
      <ContactForm
        options={options}
        context={context}
        onDirty={setDirty}
        onDone={onClose}
      />
    </PluginDialog>
  );
}
