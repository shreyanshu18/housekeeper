import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Avatar, Card, Label, Lead, Page, TabBar, Title } from "../components/Ui";
import { colors } from "../design/tokens";
import { openCounts } from "../domain/assign";
import { DEFAULT_MEMBERS } from "../domain/owners";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";

const NAV_LINKS = [
  { to: "/family/assign", label: "How I assign tasks" },
  { to: "/week", label: "This week" },
  { to: "/summary", label: "Morning summary" },
  { to: "/reminder", label: "Reminder" },
  { to: "/settings", label: "Settings" },
];

/** The family: who is in it, what each person has open, and who you are. */
export default function FamilyScreen() {
  const { members, tasks, me, setMe, addMember, removeMember, prefs } = useTasks();
  const [name, setName] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const counts = openCounts(tasks, members);
  const { session, api } = useAuth();
  const [inviteLink, setInviteLink] = useState<string | null>(null);
  const [inviteBusy, setInviteBusy] = useState(false);
  const [inviteError, setInviteError] = useState<string | null>(null);

  async function createInvite() {
    if (session === null) {
      return;
    }
    setInviteBusy(true);
    setInviteError(null);
    try {
      const token = await api.createFamilyInvite(session.key);
      setInviteLink(`${window.location.origin}/join/${token}`);
    } catch (error) {
      setInviteError(error instanceof Error ? error.message : "Could not make an invite link. Try again.");
    } finally {
      setInviteBusy(false);
    }
  }

  async function copyInvite() {
    if (inviteLink === null) {
      return;
    }
    try {
      await navigator.clipboard.writeText(inviteLink);
      setNote("Link copied. Send it to the person you are inviting.");
    } catch {
      setNote("Copy did not work. Select the link and copy it by hand.");
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (addMember(name)) {
      setNote(`${name.trim()} has been added.`);
      setName("");
    } else {
      setNote("Enter a name that is not already in the family.");
    }
  }

  return (
    <Page>
      <div style={{ padding: "56px 24px 0" }}>
        <Title>Family</Title>
        <div style={{ height: "8px" }} />
        <Lead>Tap "I am" to say which person you are. Mine on the board then shows your tasks.</Lead>
      </div>

      <div style={{ padding: "16px 20px 8px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {members.map((member) => {
          const open = counts.get(member) ?? 0;
          const isMe = me === member;
          const custom = prefs.members.includes(member);
          return (
            <Card key={member} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px" }}>
              <Avatar name={member} size={44} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "16px", fontWeight: 800 }}>
                  {member}
                  {isMe ? <span style={{ marginLeft: "8px", fontSize: "12px", color: colors.blue }}>You</span> : null}
                </div>
                <div style={{ fontSize: "13px", color: colors.muted }}>
                  {open === 0 ? "Nothing open" : `${open} open ${open === 1 ? "task" : "tasks"}`}
                </div>
              </div>
              {!isMe ? (
                <button
                  type="button"
                  onClick={() => setMe(member)}
                  style={{ height: "36px", padding: "0 12px", borderRadius: "18px", border: `1px solid ${colors.hairline}`, background: "#fff", fontSize: "13px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
                >
                  I am
                </button>
              ) : null}
              {custom && !(DEFAULT_MEMBERS as readonly string[]).includes(member) ? (
                <button
                  type="button"
                  onClick={() => removeMember(member)}
                  aria-label={`Remove ${member}`}
                  style={{ height: "36px", padding: "0 10px", borderRadius: "18px", border: 0, background: "transparent", color: colors.danger, fontSize: "13px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
                >
                  Remove
                </button>
              ) : null}
            </Card>
          );
        })}
      </div>

      <form onSubmit={submit} style={{ padding: "8px 20px 12px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <Label>Add someone</Label>
        <div style={{ display: "flex", gap: "8px" }}>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Aarav"
            aria-label="Name of the person to add"
            maxLength={24}
            style={{ flex: 1, height: "48px", borderRadius: "16px", border: `1px solid ${colors.hairline}`, padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#fff" }}
          />
          <button
            type="submit"
            disabled={name.trim().length === 0}
            style={{ height: "48px", padding: "0 18px", borderRadius: "16px", border: 0, background: colors.navy, color: "#fff", fontSize: "15px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer", opacity: name.trim().length === 0 ? 0.5 : 1 }}
          >
            Add
          </button>
        </div>
        {note ? <span role="status" style={{ fontSize: "13px", color: colors.muted }}>{note}</span> : null}
      </form>

      <div style={{ padding: "8px 20px 12px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <Label>Invite a family member</Label>
        <span style={{ fontSize: "13px", lineHeight: "18px", color: colors.muted }}>
          Make a link and send it to them. They choose their own name and password, and join from their own phone.
        </span>
        {inviteLink === null ? (
          <button
            type="button"
            onClick={() => void createInvite()}
            disabled={inviteBusy || session === null}
            style={{ height: "48px", borderRadius: "16px", border: 0, background: colors.navy, color: "#fff", fontSize: "15px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer", opacity: inviteBusy ? 0.5 : 1 }}
          >
            {inviteBusy ? "Making link…" : "Make an invite link"}
          </button>
        ) : (
          <Card style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "14px" }}>
            <input
              readOnly
              value={inviteLink}
              aria-label="Invite link"
              onFocus={(event) => event.currentTarget.select()}
              style={{ height: "44px", borderRadius: "14px", border: `1px solid ${colors.hairline}`, padding: "0 12px", fontSize: "14px", fontFamily: "inherit", background: "#fff" }}
            />
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                type="button"
                onClick={() => void copyInvite()}
                style={{ height: "44px", flex: 1, borderRadius: "14px", border: 0, background: colors.navy, color: "#fff", fontSize: "15px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
              >
                Copy link
              </button>
              <button
                type="button"
                onClick={() => setInviteLink(null)}
                style={{ height: "44px", flex: 1, borderRadius: "14px", border: `1px solid ${colors.hairline}`, background: "#fff", fontSize: "15px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
              >
                Make another
              </button>
            </div>
          </Card>
        )}
        {inviteError ? <span role="alert" style={{ fontSize: "13px", color: colors.danger }}>{inviteError}</span> : null}
      </div>

      <div style={{ padding: "8px 20px 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <Label>Tools</Label>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          {NAV_LINKS.map((link, index) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px",
                textDecoration: "none",
                color: colors.ink,
                fontSize: "16px",
                fontWeight: 700,
                borderTop: index === 0 ? "none" : `1px solid ${colors.hairline}`,
              }}
            >
              {link.label}
              <span aria-hidden="true" style={{ color: colors.muted }}>›</span>
            </Link>
          ))}
        </Card>
      </div>

      <div style={{ marginTop: "auto" }}>
        <TabBar active="family" />
      </div>
    </Page>
  );
}
