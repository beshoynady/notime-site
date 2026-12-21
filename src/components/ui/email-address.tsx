/**
 * The inbox address with one allowed line break, just before the @, so a narrow column wraps it
 * as "info / @notimehub.com" and never inside the domain (D257).
 */
import { contact } from "@/config/contact";

const [mailbox, domain] = contact.email.split("@");

export function EmailAddress() {
  return (
    <>
      {mailbox}
      <wbr />
      {`@${domain}`}
    </>
  );
}
