import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Avatar, Button, Card, Header, Label, Lead, Page, Title } from "../components/Ui";
import { colors } from "../design/tokens";
import { useTasks } from "../store/tasks";

/** Names from one sentence: "Papa, Mum, Rohan and Dadi" -> four names. */
export function namesFrom(sentence: string): string[] {
  return sentence
    .split(/[,.;!?\n]|\band\b|&/i)
    .map((part) => part.replace(/^\s*(i'?m|i am|my|our|and|the)\s+(husband|wife|son|daughter|kids?|children|mother|father)?\s*/i, "").trim())
    .map((part) => part.replace(/^(i'?m|my|our|and)\s+/i, "").trim())
    .filter((part) => part.length > 0 && part.length <= 24)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
}

/** Tell the app who lives at home. Each name becomes a family member. */
export function FamilyIntroScreen() {
  const navigate = useNavigate();
  const { addMember } = useTasks();
  const [text, setText] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    for (const name of namesFrom(text)) {
      addMember(name);
    }
    navigate("/onboarding/confirm");
  }

  return (
    <Page>
      <Header title="Your family" backTo="/onboarding/microphone" />
      <form onSubmit={submit} style={{ padding: "8px 24px 32px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <Title>Tell me about your family</Title>
        <Lead>Say or type who lives at home. First names are enough.</Lead>
        <Label>Who lives with you?</Label>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="e.g. Papa, Mum, Aarav and Meera"
          rows={3}
          aria-label="Names of people at home"
          style={{ width: "100%", borderRadius: "20px", border: `1px solid ${colors.hairline}`, padding: "16px", fontSize: "18px", lineHeight: "26px", fontFamily: "inherit", background: "#fff", resize: "none" }}
        />
        <Button>Continue</Button>
        <Link to="/onboarding/confirm" style={{ textAlign: "center", color: colors.muted, fontWeight: 700, fontSize: "14px" }}>
          Skip for now
        </Link>
      </form>
    </Page>
  );
}

/** Shows the family as it is now, so the person can check it. */
export function FamilyConfirmScreen() {
  const navigate = useNavigate();
  const { members } = useTasks();
  return (
    <Page>
      <Header title="Confirm family" backTo="/onboarding/family" />
      <div style={{ padding: "8px 24px 32px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <Title>Is this your family?</Title>
        <Lead>You can change this any time on the Family screen.</Lead>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {members.map((member) => (
            <Card key={member} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px" }}>
              <Avatar name={member} size={44} />
              <div style={{ fontSize: "16px", fontWeight: 800 }}>{member}</div>
            </Card>
          ))}
        </div>
        <Button onClick={() => navigate("/onboarding/invite")}>Yes, that's us</Button>
        <Button variant="secondary" to="/onboarding/family">
          Not right? Say it again
        </Button>
      </div>
    </Page>
  );
}

/** Explains how to share a task, with the real family listed. */
export function InviteAutoScreen() {
  const navigate = useNavigate();
  const { members } = useTasks();
  return (
    <Page>
      <Header title="Invite each person" backTo="/onboarding/confirm" />
      <div style={{ padding: "8px 24px 32px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <Title>Share a task with anyone</Title>
        <Lead>Open a task and tap "Send a link". They tap it and can mark it done, with no account needed.</Lead>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {members.map((member) => (
            <Card key={member} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px" }}>
              <Avatar name={member} size={44} />
              <div style={{ fontSize: "16px", fontWeight: 800 }}>{member}</div>
            </Card>
          ))}
        </div>
        <Button onClick={() => navigate("/onboarding/first-task")}>Continue</Button>
      </div>
    </Page>
  );
}
